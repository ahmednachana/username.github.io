import { NextRequest } from "next/server";
import { fileScanSchema } from "@/lib/validators";
import { normalizeHash } from "@/utils/sanitize";
import { checkRateLimit } from "@/utils/rateLimit";
import { scanFileHash } from "@/services/virusTotal";
import { saveScan } from "@/services/scanService";
import { apiSuccess, apiError } from "@/lib/apiResponse";

export async function POST(request: NextRequest) {
  try {
    const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "anon";
    if (!checkRateLimit(ip).allowed) return apiError("Rate limit exceeded", 429);

    const parsed = fileScanSchema.safeParse(await request.json());
    if (!parsed.success) return apiError("Validation failed", 400, parsed.error.flatten());

    const hash = normalizeHash(parsed.data.hash);
    const result = await scanFileHash(hash, parsed.data.locale);

    await saveScan(
      "file",
      hash,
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
  } catch (e) {
    return apiError(e instanceof Error ? e.message : "Scan failed", 500);
  }
}
