import { NextRequest } from "next/server";
import { getScanHistory } from "@/services/scanService";
import { logAudit } from "@/lib/audit/auditService";
import { verifyApiRequest, getClientIp } from "@/lib/security/apiAuth";

export async function GET(request: NextRequest) {
  const auth = verifyApiRequest(request);
  if (!auth.ok) {
    return Response.json({ success: false, error: auth.reason }, { status: 401 });
  }

  const limit = Math.min(500, Number(request.nextUrl.searchParams.get("limit") ?? 100));
  const scans = await getScanHistory({ limit });

  await logAudit({
    action: "export.report",
    resource: "scans/json",
    detail: `count=${scans.length}`,
    ip: getClientIp(request),
  });

  return Response.json(
    {
      exportedAt: new Date().toISOString(),
      platform: "A7 Cyber Security",
      total: scans.length,
      scans,
    },
    {
      headers: {
        "Content-Disposition": `attachment; filename="a7-scans-${Date.now()}.json"`,
      },
    }
  );
}
