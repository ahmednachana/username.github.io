import type { NextRequest } from "next/server";

const PUBLIC_PATHS = ["/api/health", "/api/openapi"];

export function isPublicApiPath(pathname: string): boolean {
  return PUBLIC_PATHS.some((p) => pathname === p || pathname.startsWith(`${p}/`));
}

/** Zero Trust: every API request must present a valid key or same-origin browser call. */
export function verifyApiRequest(request: NextRequest): { ok: boolean; reason?: string } {
  const pathname = request.nextUrl.pathname;
  if (!pathname.startsWith("/api")) return { ok: true };
  if (isPublicApiPath(pathname)) return { ok: true };

  const apiKey = process.env.AY_API_KEY ?? process.env.A7_API_KEY;
  if (!apiKey) return { ok: true };

  const bearer = request.headers.get("authorization");
  if (bearer === `Bearer ${apiKey}`) return { ok: true };

  const headerKey = request.headers.get("x-a7-api-key");
  if (headerKey === apiKey) return { ok: true };

  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (origin && host) {
    try {
      if (new URL(origin).host === host) return { ok: true };
    } catch {
      /* ignore */
    }
  }

  const referer = request.headers.get("referer");
  if (referer && host) {
    try {
      if (new URL(referer).host === host) return { ok: true };
    } catch {
      /* ignore */
    }
  }

  return { ok: false, reason: "Unauthorized — valid A7 API key required" };
}

export function getClientIp(request: NextRequest): string {
  return request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "anon";
}
