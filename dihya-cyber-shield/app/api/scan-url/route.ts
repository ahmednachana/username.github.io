import { NextRequest } from "next/server";
import { urlScanSchema } from "@/lib/validators";
import { sanitizeUrl } from "@/utils/sanitize";
import { scanUrl } from "@/services/virusTotal";
import { saveScan } from "@/services/scanService";
import { apiSuccess, apiError } from "@/lib/apiResponse";
import { securePost } from "@/lib/api/secureHandler";
import { logAudit } from "@/lib/audit/auditService";

export const POST = securePost("scan.url", async (request, { ip }) => {
  const parsed = urlScanSchema.safeParse(await request.json());
  if (!parsed.success) return apiError("Validation failed", 400, parsed.error.flatten());

  const url = sanitizeUrl(parsed.data.url);
  const result = await scanUrl(url, parsed.data.locale);

  await saveScan(
    "url",
    url,
    {
      status: result.status,
      score: result.score,
      maliciousCount: result.maliciousCount,
      harmlessCount: result.harmlessCount,
      aiExplanation: result.aiExplanation,
      recommendation: result.recommendation,
    },
    parsed.data.userId
  );

  await logAudit({
    action: "scan.url",
    resource: url,
    detail: `status=${result.status} score=${result.score}`,
    ip,
  });

  return apiSuccess({
    score: result.score,
    status: result.status,
    maliciousCount: result.maliciousCount,
    suspiciousCount: result.suspiciousCount,
    harmlessCount: result.harmlessCount,
    aiExplanation: result.aiExplanation,
    recommendation: result.recommendation,
    mock: result.mock ?? false,
  });
});
