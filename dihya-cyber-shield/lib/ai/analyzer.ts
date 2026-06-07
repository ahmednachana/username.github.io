import type { Locale } from "@/lib/i18n/config";
import type { ThreatStatus } from "@/lib/threatScorer";

export interface AIAnalysisResult {
  explanation: string;
  recommendation: string;
  threatLevel: ThreatStatus;
  riskScore: number;
}

export function analyzeUrlFile(
  status: ThreatStatus,
  score: number,
  malicious: number,
  suspicious: number,
  harmless: number,
  scanType: "url" | "file",
  target: string,
  locale: Locale = "en"
): AIAnalysisResult {
  const entity =
    locale === "ar"
      ? scanType === "url"
        ? "النطاق"
        : "الملف"
      : scanType === "url"
        ? "domain"
        : "file";
  const short = target.length > 55 ? `${target.slice(0, 52)}...` : target;

  let explanation: string;
  let recommendation: string;

  if (status === "DANGEROUS") {
    explanation =
      locale === "ar"
        ? `خطر عالٍ: ${malicious} محرك على ${short}. الدرجة: ${score}/100.`
        : `High risk: ${malicious} engines flagged ${entity} (${short}). Score: ${score}/100.`;
    recommendation =
      locale === "ar"
        ? "احظر فوراً. لا تُدخل بيانات حساسة."
        : "Block immediately. Do not enter credentials.";
  } else if (status === "SUSPICIOUS") {
    explanation =
      locale === "ar"
        ? `مشبوه: ${malicious} خبيث، ${suspicious} مشبوه. ${score}/100.`
        : `Suspicious: ${malicious} malicious, ${suspicious} suspicious. Score: ${score}/100.`;
    recommendation =
      locale === "ar"
        ? "تحقق من المصدر قبل المتابعة."
        : "Verify source before proceeding.";
  } else {
    explanation =
      locale === "ar"
        ? `آمن: لا تهديدات معروفة. ${score}/100.`
        : `Safe: no known threats on ${entity}. Score: ${score}/100.`;
    recommendation =
      locale === "ar" ? "استمر بالمراقبة." : "Continue standard monitoring.";
  }

  return { explanation, recommendation, threatLevel: status, riskScore: score };
}

export function analyzeWifi(
  status: ThreatStatus,
  score: number,
  ssid: string,
  securityType: string,
  flags: string[],
  locale: Locale = "en"
): AIAnalysisResult {
  let explanation: string;
  let recommendation: string;

  if (flags.includes("OPEN")) {
    explanation =
      locale === "ar"
        ? `حرج: شبكة مفتوحة "${ssid}". ${score}/100.`
        : `CRITICAL: Open Wi-Fi "${ssid}". Score: ${score}/100.`;
    recommendation = locale === "ar" ? "لا تنقل بيانات حساسة." : "Never send sensitive data.";
  } else if (flags.includes("WEP") || flags.includes("FAKE_SSID")) {
    explanation =
      locale === "ar"
        ? `خطر: "${ssid}" (${securityType}). ${score}/100.`
        : `Risk: "${ssid}" (${securityType}). Score: ${score}/100.`;
    recommendation = locale === "ar" ? "تجنب الاتصال." : "Avoid connecting.";
  } else {
    explanation =
      locale === "ar"
        ? `مقبول: "${ssid}" يستخدم ${securityType}. ${score}/100.`
        : `Acceptable: "${ssid}" uses ${securityType}. Score: ${score}/100.`;
    recommendation = locale === "ar" ? "تحقق من اسم الشبكة." : "Verify SSID spelling.";
  }

  return { explanation, recommendation, threatLevel: status, riskScore: score };
}

export function analyzeSandbox(
  status: ThreatStatus,
  score: number,
  url: string,
  blockedScripts: number,
  locale: Locale = "en"
): AIAnalysisResult {
  const short = url.length > 50 ? `${url.slice(0, 47)}...` : url;
  let explanation: string;
  let recommendation: string;

  if (status === "DANGEROUS") {
    explanation =
      locale === "ar"
        ? `Sandbox: ${blockedScripts} سكربت محظور على ${short}.`
        : `Sandbox: ${blockedScripts} scripts blocked on ${short}. Score: ${score}/100.`;
    recommendation = locale === "ar" ? "لا تزُر خارج Sandbox." : "Do not visit outside sandbox.";
  } else if (status === "SUSPICIOUS") {
    explanation =
      locale === "ar"
        ? `مشبوه في Sandbox: ${short}.`
        : `Suspicious sandbox report: ${short}. Score: ${score}/100.`;
    recommendation = locale === "ar" ? "راجع السجلات." : "Review activity logs.";
  } else {
    explanation =
      locale === "ar"
        ? `آمن في العزل: ${short}.`
        : `Safe in isolation: ${short}. Score: ${score}/100.`;
    recommendation = locale === "ar" ? "تحقق من المصدر." : "Verify source.";
  }

  return { explanation, recommendation, threatLevel: status, riskScore: score };
}

export function analyzeVirusTotalResults(
  stats: { malicious: number; suspicious: number; harmless: number },
  status: ThreatStatus,
  score: number,
  scanType: "url" | "file",
  target: string,
  locale: Locale = "en"
): string {
  return analyzeUrlFile(
    status,
    score,
    stats.malicious,
    stats.suspicious,
    stats.harmless,
    scanType,
    target,
    locale
  ).explanation;
}
