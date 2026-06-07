import { NextRequest } from "next/server";
import { urlScanSchema } from "@/lib/validators";
import { sanitizeUrl } from "@/utils/sanitize";
import { checkBlacklist } from "@/lib/browser/blacklist";
import { analyzeDomain } from "@/services/domainIntel";
import { isSandboxUrlAllowed } from "@/sandbox/browser";
import { apiSuccess, apiError } from "@/lib/apiResponse";
import { securePost } from "@/lib/api/secureHandler";

export const POST = securePost("browser.check", async (request) => {
  const parsed = urlScanSchema.safeParse(await request.json());
  if (!parsed.success) return apiError("Validation failed", 400, parsed.error.flatten());

  const url = sanitizeUrl(parsed.data.url);
  if (!isSandboxUrlAllowed(url)) return apiError("URL blocked by sandbox policy", 403);

  const hostname = new URL(url).hostname;
  const [blacklist, intel] = await Promise.all([
    checkBlacklist(url),
    analyzeDomain(hostname, parsed.data.locale),
  ]);

  return apiSuccess({
    url,
    hostname,
    blacklisted: blacklist.listed,
    blacklistSources: blacklist.source,
    domainAge: intel.age,
    trustScore: 100 - intel.score,
    riskScore: intel.score,
    status: intel.status,
    flags: intel.flags,
    sslValid: intel.ssl.valid,
    recommendation: intel.recommendation,
  });
});
