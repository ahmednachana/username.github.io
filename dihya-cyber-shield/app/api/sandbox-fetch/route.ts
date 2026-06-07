import { NextRequest } from "next/server";
import { sandboxFetchSchema } from "@/lib/validators";
import { sanitizeUrl } from "@/utils/sanitize";
import { checkRateLimit } from "@/utils/rateLimit";
import { buildSandboxReport, fetchSandboxPage, isSandboxUrlAllowed } from "@/sandbox/browser";
import { saveScan } from "@/services/scanService";
import { apiSuccess, apiError } from "@/lib/apiResponse";

export async function POST(request: NextRequest) {
  try {
    const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "anon";
    if (!checkRateLimit(ip).allowed) return apiError("Rate limit exceeded", 429);

    const parsed = sandboxFetchSchema.safeParse(await request.json());
    if (!parsed.success) return apiError("Validation failed", 400, parsed.error.flatten());

    const url = sanitizeUrl(parsed.data.url);
    if (!isSandboxUrlAllowed(url)) return apiError("URL blocked", 403);

    const { html, finalUrl } = await fetchSandboxPage(url);
    const report = buildSandboxReport(finalUrl, html, parsed.data.locale);

    await saveScan("sandbox", finalUrl, {
      status: report.status,
      score: report.score,
      maliciousCount: report.blockedScripts,
      aiExplanation: report.aiExplanation,
      recommendation: report.recommendation,
    });

    return apiSuccess(report);
  } catch (e) {
    return apiError(e instanceof Error ? e.message : "Sandbox failed", 500);
  }
}
