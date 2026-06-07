/** Local threat blacklist + optional Google Safe Browsing check */

const STATIC_BLACKLIST = new Set([
  "malware.wicar.org",
  "testsafebrowsing.appspot.com",
  "phishing.example.com",
  "evil.com",
  "secure-login-verify.com",
  "account-update-now.net",
  "free-gift-winner.xyz",
  "bank-verify-online.top",
]);

let cachedOpenList: Set<string> | null = null;
let cacheTime = 0;
const CACHE_TTL = 86_400_000; // 24h

async function fetchOpenPhishList(): Promise<Set<string>> {
  if (cachedOpenList && Date.now() - cacheTime < CACHE_TTL) return cachedOpenList;
  try {
    const res = await fetch("https://openphish.com/feed.txt", {
      signal: AbortSignal.timeout(8000),
      next: { revalidate: 86400 },
    });
    if (!res.ok) throw new Error("fetch failed");
    const text = await res.text();
    const domains = new Set<string>();
    text.split("\n").forEach((line) => {
      try {
        const host = new URL(line.trim()).hostname.toLowerCase();
        if (host) domains.add(host);
      } catch {
        /* skip */
      }
    });
    cachedOpenList = domains;
    cacheTime = Date.now();
    return domains;
  } catch {
    return cachedOpenList ?? new Set();
  }
}

export function extractHostname(url: string): string {
  return new URL(url).hostname.toLowerCase();
}

export async function checkBlacklist(url: string): Promise<{
  listed: boolean;
  source: string[];
  hostname: string;
}> {
  const hostname = extractHostname(url);
  const sources: string[] = [];

  if (STATIC_BLACKLIST.has(hostname)) sources.push("AY_STATIC");
  if (hostname.endsWith(".tk") || hostname.endsWith(".ml") || hostname.endsWith(".ga")) {
    sources.push("SUSPICIOUS_TLD");
  }

  const openList = await fetchOpenPhishList();
  if (openList.has(hostname) || [...openList].some((d) => hostname.endsWith(`.${d}`))) {
    sources.push("OPENPHISH");
  }

  const gsbKey = process.env.GOOGLE_SAFEBROWSING_API_KEY;
  if (gsbKey) {
    try {
      const res = await fetch(
        `https://safebrowsing.googleapis.com/v4/threatMatches:find?key=${gsbKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            client: { clientId: "ay-cyber-shield", clientVersion: "1.0" },
            threatInfo: {
              threatTypes: ["MALWARE", "SOCIAL_ENGINEERING", "UNWANTED_SOFTWARE"],
              platformTypes: ["ANY_PLATFORM"],
              threatEntryTypes: ["URL"],
              threatEntries: [{ url }],
            },
          }),
          signal: AbortSignal.timeout(8000),
        }
      );
      if (res.ok) {
        const data = await res.json();
        if (data.matches?.length) sources.push("GOOGLE_SAFEBROWSING");
      }
    } catch {
      /* optional */
    }
  }

  return { listed: sources.length > 0, source: sources, hostname };
}
