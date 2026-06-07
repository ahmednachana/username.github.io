import { sanitizeUrl } from "@/utils/sanitize";
import { isSandboxUrlAllowed, sanitizeHtml, extractTitle } from "@/sandbox/browser";

export function normalizeBrowserUrl(input: string): string {
  const trimmed = input.trim();
  if (!trimmed) throw new Error("Empty URL");
  if (/^https?:\/\//i.test(trimmed)) return sanitizeUrl(trimmed);
  if (trimmed.includes(".") && !trimmed.includes(" ")) return sanitizeUrl(`https://${trimmed}`);
  return sanitizeUrl(`https://www.google.com/search?q=${encodeURIComponent(trimmed)}`);
}

export async function fetchProxyPage(url: string) {
  const safe = normalizeBrowserUrl(url);
  if (!isSandboxUrlAllowed(safe)) throw new Error("URL blocked by sandbox policy");

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 20000);
  try {
    const res = await fetch(safe, {
      signal: controller.signal,
      redirect: "follow",
      headers: {
        Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
        "Accept-Language": "en-US,en;q=0.9,ar;q=0.8",
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
      },
    });
    const contentType = res.headers.get("content-type") ?? "";
    if (!contentType.includes("text/html") && !contentType.includes("application/xhtml")) {
      throw new Error("Not an HTML page — cannot display in browser");
    }
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return { html: await res.text(), finalUrl: res.url || safe };
  } finally {
    clearTimeout(timeout);
  }
}

export function buildProxyDocument(
  html: string,
  pageUrl: string,
  options: { safeMode: boolean; parentOrigin: string }
): string {
  const parsed = new URL(pageUrl);
  const origin = parsed.origin;
  const base = `<base href="${origin}/" target="_self">`;
  const meta = `<meta name="referrer" content="no-referrer">`;
  const navGuard = `<script>
(function(){
  var ORIGIN=${JSON.stringify(options.parentOrigin)};
  function notify(href){try{parent.postMessage({type:'ay-browser-nav',href:href},ORIGIN);}catch(e){}}
  document.addEventListener('click',function(e){
    var a=e.target.closest('a[href]');
    if(!a)return;
    var h=a.getAttribute('href');
    if(!h||h.startsWith('#')||h.startsWith('javascript:'))return;
    e.preventDefault();e.stopPropagation();
    try{notify(new URL(h,${JSON.stringify(pageUrl)}).href);}catch(x){notify(h);}
  },true);
  document.addEventListener('submit',function(e){
    e.preventDefault();
    var f=e.target;
    if(f&&f.action){try{notify(new URL(f.action,${JSON.stringify(pageUrl)}).href);}catch(x){}}
  },true);
})();
<\/script>`;

  let body = html.slice(0, 800_000);
  if (options.safeMode) body = sanitizeHtml(body);

  body = body.replace(/<meta[^>]+http-equiv=["']?Content-Security-Policy["']?[^>]*>/gi, "");
  body = body.replace(/<meta[^>]+http-equiv=["']?X-Frame-Options["']?[^>]*>/gi, "");

  const inject = `${meta}${base}${navGuard}`;
  if (/<head[^>]*>/i.test(body)) return body.replace(/<head[^>]*>/i, (m) => `${m}${inject}`);
  if (/<html[^>]*>/i.test(body)) return body.replace(/<html[^>]*>/i, (m) => `${m}<head>${inject}</head>`);
  return `<!DOCTYPE html><html><head>${inject}<title>${extractTitle(body)}</title></head><body>${body}</body></html>`;
}

export { extractTitle, isSandboxUrlAllowed };
