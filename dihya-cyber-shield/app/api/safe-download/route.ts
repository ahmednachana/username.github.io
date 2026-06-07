import { urlScanSchema } from "@/lib/validators";
import { analyzeDownloadLink } from "@/lib/safeDownload/analyzer";
import { saveScan } from "@/services/scanService";
import { apiSuccess, apiError } from "@/lib/apiResponse";
import { securePost } from "@/lib/api/secureHandler";

export const POST = securePost("scan.download", async (request) => {
  const parsed = urlScanSchema.safeParse(await request.json());
  if (!parsed.success) return apiError("Validation failed", 400, parsed.error.flatten());

  const result = await analyzeDownloadLink(parsed.data.url, parsed.data.locale);

  await saveScan("url", result.url, {
    status: result.status,
    score: result.score,
    maliciousCount: result.urlAnalysis.malicious,
    aiExplanation: result.aiExplanation,
    recommendation: result.recommendation,
  });

  return apiSuccess(result);
});
