import { NextRequest, NextResponse } from "next/server";
import { checkRateLimit } from "@/utils/rateLimit";
import { buildProxyDocument, fetchProxyPage, normalizeBrowserUrl } from "@/lib/browser/proxy";

export async function GET(request: NextRequest) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "anon";
  if (!checkRateLimit(ip).allowed) {
    return new NextResponse("Rate limit exceeded", { status: 429 });
  }

  const rawUrl = request.nextUrl.searchParams.get("url");
  if (!rawUrl) {
    return new NextResponse("Missing url parameter", { status: 400 });
  }

  const safeMode = request.nextUrl.searchParams.get("safe") !== "0";
  const parentOrigin = request.nextUrl.origin;

  try {
    const target = normalizeBrowserUrl(rawUrl);
    const { html, finalUrl } = await fetchProxyPage(target);
    const doc = buildProxyDocument(html, finalUrl, { safeMode, parentOrigin });

    return new NextResponse(doc, {
      status: 200,
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "X-Frame-Options": "SAMEORIGIN",
        "Content-Security-Policy":
          "default-src * data: blob: 'unsafe-inline' 'unsafe-eval'; frame-ancestors 'self';",
        "Cache-Control": "no-store",
      },
    });
  } catch (e) {
    const msg = e instanceof Error ? e.message : "Proxy failed";
    const errHtml = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
      body{font-family:system-ui;background:#202124;color:#e8eaed;display:flex;align-items:center;justify-content:center;min-height:100vh;margin:0}
      .box{max-width:480px;padding:2rem;text-align:center}
      h1{font-size:1.25rem;color:#f28b82}
      p{color:#9aa0a6;font-size:0.875rem}
      code{display:block;margin-top:1rem;padding:0.75rem;background:#303134;border-radius:8px;font-size:0.75rem;word-break:break-all}
    </style></head><body><div class="box"><h1>Cannot load page</h1><p>${msg.replace(/</g, "&lt;")}</p><code>${rawUrl.replace(/</g, "&lt;")}</code></div></body></html>`;
    return new NextResponse(errHtml, {
      status: 502,
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "X-Frame-Options": "SAMEORIGIN",
        "Cache-Control": "no-store",
      },
    });
  }
}
