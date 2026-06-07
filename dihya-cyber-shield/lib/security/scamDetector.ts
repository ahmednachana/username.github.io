import type { Locale } from "@/lib/i18n/config";
import type { ThreatStatus } from "@/lib/threatScorer";

export interface ScamAnalysisResult {
  score: number;
  status: ThreatStatus;
  indicators: { type: string; detail: string }[];
  categories: string[];
  aiExplanation: string;
  recommendation: string;
}

const PATTERNS = {
  urgency: [/urgent/i, /immediately/i, /within\s*24/i, /act\s*now/i, /expir/i, /فور/i, /عاجل/i, /الآن/i, /سريع/i],
  phishing: [/verify\s*your/i, /confirm\s*your/i, /click\s*here/i, /update\s*your/i, /suspend/i, /locked/i, /تحقق/i, /اضغط/i, /حساب/i, /موقوف/i],
  financial: [/wire\s*transfer/i, /bitcoin/i, /crypto/i, /gift\s*card/i, /refund/i, /tax/i, /IRS/i, /تحويل/i, /بitcoin/i, /ضريبة/i],
  impersonation: [/bank/i, /paypal/i, /amazon/i, /microsoft/i, /apple/i, /google/i, /support@/i, /بنك/i, /مايكرو/i],
  prize: [/won/i, /winner/i, /lottery/i, /prize/i, /congratulations/i, /جائزة/i, /فز/i, /مبروك/i],
  credential: [/password/i, /login/i, /credentials/i, /OTP/i, /verification\s*code/i, /كلمة\s*المرور/i, /رمز/i],
};

const TYPE_LABELS: Record<string, Record<Locale, string>> = {
  urgency: { en: "Urgency language", ar: "لغة استعجال", rif: "Awal ussuɣ" },
  phishing: { en: "Phishing indicators", ar: "مؤشرات تصيد", rif: "Amnir n tɣellist" },
  financial: { en: "Financial fraud", ar: "احتيال مالي", rif: "Aɣellist n idrimen" },
  impersonation: { en: "Impersonation", ar: "انتحال هوية", rif: "Aɣellist n isem" },
  prize: { en: "Prize scam", ar: "احتيال جوائز", rif: "Aɣellist n tukra" },
  credential: { en: "Credential harvest", ar: "سرقة بيانات", rif: "Aɣellist n uɣer" },
};

export function analyzeScamText(text: string, locale: Locale = "en"): ScamAnalysisResult {
  const indicators: { type: string; detail: string }[] = [];
  const categories: string[] = [];
  let score = 5;

  for (const [key, patterns] of Object.entries(PATTERNS)) {
    for (const p of patterns) {
      if (p.test(text)) {
        const label = TYPE_LABELS[key]?.[locale] ?? TYPE_LABELS[key]?.en ?? key;
        if (!categories.includes(key)) {
          categories.push(key);
          indicators.push({ type: label, detail: p.source.slice(0, 40) });
          score += key === "phishing" || key === "credential" ? 25 : key === "financial" ? 20 : 15;
        }
        break;
      }
    }
  }

  if (/http[s]?:\/\//i.test(text)) {
    indicators.push({
      type: locale === "ar" ? "رابط مشبوه" : "Suspicious link",
      detail: "URL detected",
    });
    score += 15;
  }

  if (text.length < 20) score = Math.max(score, 10);
  score = Math.min(100, score);

  let status: ThreatStatus = "SAFE";
  if (score >= 60 || categories.includes("phishing") || categories.includes("credential")) status = "DANGEROUS";
  else if (score >= 30) status = "SUSPICIOUS";

  const aiExplanation =
    locale === "ar"
      ? `تحليل AI: ${indicators.length} مؤشرات (${categories.join(", ") || "لا شيء"}). الدرجة: ${score}/100.`
      : locale === "rif"
        ? `Asnfar AI: ${indicators.length} imniren. Asgass: ${score}/100.`
        : `AI analysis: ${indicators.length} indicators (${categories.join(", ") || "none"}). Score: ${score}/100.`;

  const recommendation =
    status === "DANGEROUS"
      ? locale === "ar"
        ? "احتيال محتمل — لا ترد ولا تنقر على أي رابط."
        : locale === "rif"
          ? "Aɣellist — ur tettuɣ ara."
          : "Likely scam — do not reply or click any links."
      : status === "SUSPICIOUS"
        ? locale === "ar"
          ? "رسالة مشبوهة — تحقق من المصدر."
          : "Suspicious message — verify the source."
        : locale === "ar"
          ? "لا مؤشرات خطيرة واضحة."
          : "No strong scam indicators detected.";

  return { score, status, indicators, categories, aiExplanation, recommendation };
}
