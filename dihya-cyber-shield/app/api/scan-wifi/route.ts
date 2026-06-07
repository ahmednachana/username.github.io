import { NextRequest } from "next/server";
import { wifiScanSchema } from "@/lib/validators";
import { checkRateLimit } from "@/utils/rateLimit";
import { analyzeWifiNetwork } from "@/services/wifiAnalyzer";
import { saveScan } from "@/services/scanService";
import { apiSuccess, apiError } from "@/lib/apiResponse";

export async function POST(request: NextRequest) {
  try {
    const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "anon";
    if (!checkRateLimit(ip).allowed) return apiError("Rate limit exceeded", 429);

    const parsed = wifiScanSchema.safeParse(await request.json());
    if (!parsed.success) return apiError("Validation failed", 400, parsed.error.flatten());

    const result = analyzeWifiNetwork(
      parsed.data.ssid,
      parsed.data.securityType,
      parsed.data.gateway || undefined,
      parsed.data.locale
    );

    await saveScan(
      "wifi",
      `${parsed.data.ssid} [${parsed.data.securityType}]`,
      {
        status: result.status,
        score: result.score,
        aiExplanation: result.aiExplanation,
        recommendation: result.recommendation,
      },
      parsed.data.userId
    );

    return apiSuccess(result);
  } catch (e) {
    return apiError(e instanceof Error ? e.message : "WiFi scan failed", 500);
  }
}
