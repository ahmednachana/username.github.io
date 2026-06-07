import type { Locale } from "@/lib/i18n/config";
import type { ThreatStatus } from "@/lib/threatScorer";

export interface BrowserSecurityReport {
  score: number;
  status: ThreatStatus;
  checks: { name: string; value: string; safe: boolean }[];
  aiExplanation: string;
  recommendation: string;
}

export function runBrowserSecurityTest(locale: Locale = "en"): BrowserSecurityReport {
  if (typeof window === "undefined") {
    return {
      score: 0,
      status: "SAFE",
      checks: [],
      aiExplanation: "Client only",
      recommendation: "",
    };
  }

  const checks: BrowserSecurityReport["checks"] = [];
  let score = 100;

  const isHttps = window.location.protocol === "https:";
  checks.push({
    name: locale === "ar" ? "HTTPS" : "HTTPS",
    value: isHttps ? "Enabled" : "Not enabled",
    safe: isHttps,
  });
  if (!isHttps) score -= 30;

  const cookiesEnabled = navigator.cookieEnabled;
  checks.push({
    name: locale === "ar" ? "Cookies" : "Cookies",
    value: cookiesEnabled ? "Enabled" : "Disabled",
    safe: true,
  });

  let thirdPartyCookies = "Unknown";
  try {
    document.cookie = "ay_test=1; SameSite=Strict";
    thirdPartyCookies = document.cookie.includes("ay_test") ? "Accessible" : "Blocked";
    document.cookie = "ay_test=; max-age=0";
  } catch {
    thirdPartyCookies = "Blocked";
  }
  checks.push({
    name: locale === "ar" ? "Cookie access" : "Cookie access",
    value: thirdPartyCookies,
    safe: thirdPartyCookies !== "Accessible" || isHttps,
  });

  const doNotTrack = navigator.doNotTrack === "1";
  checks.push({
    name: "Do Not Track",
    value: doNotTrack ? "Enabled" : "Disabled",
    safe: doNotTrack,
  });
  if (!doNotTrack) score -= 5;

  const ua = navigator.userAgent;
  const outdated = /MSIE|Trident/i.test(ua);
  checks.push({
    name: locale === "ar" ? "المتصفح" : "Browser",
    value: outdated ? "Outdated" : "Modern",
    safe: !outdated,
  });
  if (outdated) score -= 25;

  let storageAccessible = true;
  try {
    localStorage.setItem("ay_sec_test", "1");
    localStorage.removeItem("ay_sec_test");
  } catch {
    storageAccessible = false;
  }
  checks.push({
    name: locale === "ar" ? "Local Storage" : "Local Storage",
    value: storageAccessible ? "Accessible" : "Restricted",
    safe: storageAccessible,
  });

  const lang = navigator.language ?? "unknown";
  checks.push({
    name: locale === "ar" ? "اللغة" : "Language",
    value: lang,
    safe: true,
  });

  score = Math.max(0, Math.min(100, score));
  let status: ThreatStatus = "SAFE";
  if (score < 50) status = "DANGEROUS";
  else if (score < 75) status = "SUSPICIOUS";

  const aiExplanation =
    locale === "ar"
      ? `اختبار أمان المتصفح: ${checks.filter((c) => c.safe).length}/${checks.length} فحوصات ناجحة. الدرجة: ${score}/100.`
      : `Browser security test: ${checks.filter((c) => c.safe).length}/${checks.length} checks passed. Score: ${score}/100.`;

  const recommendation =
    !isHttps
      ? locale === "ar"
        ? "استخدم HTTPS دائماً للمواقع الحساسة."
        : "Always use HTTPS for sensitive sites."
      : locale === "ar"
        ? "حافظ على تحديث المتصفح وفعّل Do Not Track."
        : "Keep browser updated and enable Do Not Track.";

  return { score, status, checks, aiExplanation, recommendation };
}
