import { NextRequest } from "next/server";
import { domainIntelSchema } from "@/lib/validators";
import { analyzeDomain } from "@/services/domainIntel";
import { saveScan } from "@/services/scanService";
import { checkRateLimit } from "@/utils/rateLimit";
import { apiSuccess, apiError } from "@/lib/apiResponse";

export async function POST(request: NextRequest) {
  try {
    const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "anon";
    if (!checkRateLimit(ip).allowed) return apiError("Rate limit exceeded", 429);

    const parsed = domainIntelSchema.safeParse(await request.json());
    if (!parsed.success) return apiError("Validation failed", 400, parsed.error.flatten());

    const result = await analyzeDomain(parsed.data.domain, parsed.data.locale);
    await saveScan("domain", result.domain, {
      status: result.status,
      score: result.score,
      aiExplanation: result.aiExplanation,
      recommendation: result.recommendation,
    });

    return apiSuccess(result);
  } catch (e) {
    return apiError(e instanceof Error ? e.message : "Analysis failed", 500);
  }
}
