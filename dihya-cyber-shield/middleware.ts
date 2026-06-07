import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { verifyApiRequest, isPublicApiPath } from "@/lib/security/apiAuth";

function securityHeaders(res: NextResponse, pathname: string) {
  const isBrowserProxy = pathname.startsWith("/api/browser-proxy");
  res.headers.set("X-Frame-Options", isBrowserProxy ? "SAMEORIGIN" : "DENY");
  res.headers.set("X-Content-Type-Options", "nosniff");
  res.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  res.headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
  res.headers.set(
    "Strict-Transport-Security",
    "max-age=63072000; includeSubDomains; preload"
  );
  if (!isBrowserProxy) {
    res.headers.set(
      "Content-Security-Policy",
      "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: https://picsum.photos https://fastly.picsum.photos https://loremflickr.com https://placekitten.com; connect-src 'self'; font-src 'self' data:; frame-src 'self'; frame-ancestors 'none';"
    );
  }
  return res;
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname.startsWith("/api") && !isPublicApiPath(pathname)) {
    const auth = verifyApiRequest(request);
    if (!auth.ok) {
      return securityHeaders(
        NextResponse.json({ success: false, error: auth.reason ?? "Unauthorized" }, { status: 401 }),
        pathname
      );
    }
  }

  return securityHeaders(NextResponse.next(), pathname);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)"],
};
