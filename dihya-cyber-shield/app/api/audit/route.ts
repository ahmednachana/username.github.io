import { NextRequest } from "next/server";
import { getAuditLogs } from "@/lib/audit/auditService";
import { apiSuccess } from "@/lib/apiResponse";
import { verifyApiRequest } from "@/lib/security/apiAuth";

export async function GET(request: NextRequest) {
  const auth = verifyApiRequest(request);
  if (!auth.ok) {
    return Response.json({ success: false, error: auth.reason }, { status: 401 });
  }
  const limit = Math.min(200, Number(request.nextUrl.searchParams.get("limit") ?? 100));
  const logs = await getAuditLogs(limit);
  return apiSuccess({ logs, total: logs.length });
}
