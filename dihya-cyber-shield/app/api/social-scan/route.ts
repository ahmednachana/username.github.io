import { socialScanSchema } from "@/lib/validators";
import { parseSocialProfile, analyzeSocialProfile } from "@/lib/social/heuristics";
import { saveScan } from "@/services/scanService";
import { apiSuccess, apiError } from "@/lib/apiResponse";
import { securePost } from "@/lib/api/secureHandler";

export const POST = securePost("scan.social", async (request) => {
  const parsed = socialScanSchema.safeParse(await request.json());
  if (!parsed.success) return apiError("Validation failed", 400, parsed.error.flatten());

  const profile = parseSocialProfile(parsed.data.profileUrl);
  if (!profile) return apiError("Invalid or unsupported profile URL", 400);

  const result = analyzeSocialProfile(profile.platform, profile.username, profile.url, parsed.data.locale);

  await saveScan("url", profile.url, {
    status: result.status,
    score: result.riskScore,
    aiExplanation: result.aiExplanation,
    recommendation: result.recommendation,
  });

  return apiSuccess(result);
});
