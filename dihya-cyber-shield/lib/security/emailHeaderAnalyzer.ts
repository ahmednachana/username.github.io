import type { Locale } from "@/lib/i18n/config";
import type { ThreatStatus } from "@/lib/threatScorer";

export interface EmailHeaderResult {
  score: number;
  status: ThreatStatus;
  spf: { found: boolean; result: string; pass: boolean };
  dkim: { found: boolean; result: string; pass: boolean };
  dmarc: { found: boolean; result: string; pass: boolean };
  indicators: string[];
  aiExplanation: string;
  recommendation: string;
}

function extractAuth(headers: string, type: "spf" | "dkim" | "dmarc") {
  const re = new RegExp(`${type}=([^;\\s]+)`, "i");
  const authResults = headers.match(/Authentication-Results:[^\n]+/gi) ?? [];
  for (const line of authResults) {
    const m = line.match(re);
    if (m) return { found: true, result: m[1].toLowerCase(), pass: m[1].toLowerCase() === "pass" };
  }
  if (type === "dkim" && /DKIM-Signature:/i.test(headers)) {
    return { found: true, result: "present", pass: true };
  }
  return { found: false, result: "none", pass: false };
}

export function analyzeEmailHeaders(headers: string, locale: Locale = "en"): EmailHeaderResult {
  const h = headers.trim();
  const spf = extractAuth(h, "spf");
  const dkim = extractAuth(h, "dkim");
  const dmarc = extractAuth(h, "dmarc");

  const indicators: string[] = [];
  let score = 20;

  if (!spf.found) {
    indicators.push(locale === "ar" ? "SPF غير موجود" : "SPF not found");
    score += 25;
  } else if (!spf.pass) {
    indicators.push(locale === "ar" ? `SPF فشل: ${spf.result}` : `SPF fail: ${spf.result}`);
    score += 35;
  }

  if (!dkim.found) {
    indicators.push(locale === "ar" ? "DKIM غير موجود" : "DKIM not found");
    score += 20;
  } else if (!dkim.pass) {
    indicators.push(locale === "ar" ? "DKIM غير متحقق" : "DKIM not verified");
    score += 25;
  }

  if (!dmarc.found) {
    indicators.push(locale === "ar" ? "DMARC غير موجود" : "DMARC not found");
    score += 15;
  } else if (!dmarc.pass) {
    indicators.push(locale === "ar" ? `DMARC فشل: ${dmarc.result}` : `DMARC fail: ${dmarc.result}`);
    score += 30;
  }

  if (/Received:.*\[.*\d+\.\d+\.\d+\.\d+.*\]/i.test(h) && /from.*@(gmail|yahoo|outlook)/i.test(h)) {
    const mismatch = /Received-SPF:\s*fail/i.test(h);
    if (mismatch) indicators.push(locale === "ar" ? "تعارض SPF/المُرسِل" : "SPF/sender mismatch");
  }

  if (/X-Phish/i.test(h) || /X-Spam-Flag:\s*YES/i.test(h)) {
    indicators.push(locale === "ar" ? "علامة spam/phish" : "Spam/phish flag detected");
    score += 40;
  }

  score = Math.min(100, score);
  let status: ThreatStatus = "SAFE";
  if (score >= 65) status = "DANGEROUS";
  else if (score >= 35) status = "SUSPICIOUS";

  const aiExplanation =
    locale === "ar"
      ? `تحليل رأس البريد: ${indicators.length} مؤشرات. SPF: ${spf.result}, DKIM: ${dkim.result}, DMARC: ${dmarc.result}. الدرجة: ${score}/100.`
      : `Email header analysis: ${indicators.length} indicators. SPF: ${spf.result}, DKIM: ${dkim.result}, DMARC: ${dmarc.result}. Score: ${score}/100.`;

  const recommendation =
    status === "DANGEROUS"
      ? locale === "ar"
        ? "لا تثق بهذا البريد. احذفه ولا تنقر على الروابط."
        : "Do not trust this email. Delete it and do not click links."
      : status === "SUSPICIOUS"
        ? locale === "ar"
          ? "تحقق من هوية المُرسِل قبل التفاعل."
          : "Verify sender identity before interacting."
        : locale === "ar"
          ? "رؤوس البريد تبدو سليمة — استمر بحذر."
          : "Headers look legitimate — proceed with caution.";

  return { score, status, spf, dkim, dmarc, indicators, aiExplanation, recommendation };
}
