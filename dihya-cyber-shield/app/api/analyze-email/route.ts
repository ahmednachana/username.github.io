import { NextRequest } from "next/server";
import { emailAnalyzeSchema } from "@/lib/validators";
import { analyzeEmailHeaders } from "@/lib/security/emailHeaderAnalyzer";
import { saveScan } from "@/services/scanService";
import { checkRateLimit } from "@/utils/rateLimit";
import { apiSuccess, apiError } from "@/lib/apiResponse";

export async function POST(request: NextRequest) {
  try {
    const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "anon";
    if (!checkRateLimit(ip).allowed) return apiError("Rate limit exceeded", 429);

    const parsed = emailAnalyzeSchema.safeParse(await request.json());
    if (!parsed.success) return apiError("Validation failed", 400, parsed.error.flatten());

    const result = analyzeEmailHeaders(parsed.data.headers, parsed.data.locale);
    await saveScan("email", "email-headers", {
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
