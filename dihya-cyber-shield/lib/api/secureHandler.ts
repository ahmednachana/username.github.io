import type { NextRequest } from "next/server";
import { verifyApiRequest, getClientIp } from "@/lib/security/apiAuth";
import { logAudit } from "@/lib/audit/auditService";
import { checkRateLimit } from "@/utils/rateLimit";
import { apiError } from "@/lib/apiResponse";

type Handler = (request: NextRequest, ctx: { ip: string }) => Promise<Response>;

export function securePost(action: string, handler: Handler) {
  return async (request: NextRequest) => {
    const ip = getClientIp(request);
    const ua = request.headers.get("user-agent") ?? undefined;

    const auth = verifyApiRequest(request);
    if (!auth.ok) {
      await logAudit({
        action: "auth.denied",
        resource: request.nextUrl.pathname,
        detail: auth.reason,
        status: "blocked",
        ip,
        userAgent: ua,
      });
      return apiError(auth.reason ?? "Unauthorized", 401);
    }

    const rate = checkRateLimit(ip);
    if (!rate.allowed) {
      await logAudit({
        action,
        resource: request.nextUrl.pathname,
        detail: "Rate limit exceeded",
        status: "blocked",
        ip,
        userAgent: ua,
      });
      return apiError("Rate limit exceeded", 429);
    }

    try {
      const res = await handler(request, { ip });
      const ok = res.status < 400;
      await logAudit({
        action,
        resource: request.nextUrl.pathname,
        status: ok ? "success" : "failure",
        ip,
        userAgent: ua,
      });
      return res;
    } catch (e) {
      await logAudit({
        action,
        resource: request.nextUrl.pathname,
        detail: e instanceof Error ? e.message : "error",
        status: "failure",
        ip,
        userAgent: ua,
      });
      return apiError(e instanceof Error ? e.message : "Internal error", 500);
    }
  };
}
