import type { Locale } from "@/lib/i18n/config";
import type { ThreatStatus } from "@/lib/threatScorer";

export type SocialPlatform = "facebook" | "instagram" | "tiktok" | "x" | "unknown";

export interface SocialScanResult {
  platform: SocialPlatform;
  username: string;
  profileUrl: string;
  fakeScore: number;
  privacyScore: number;
  activityScore: number;
  riskScore: number;
  status: ThreatStatus;
  isLikelyFake: boolean;
  flags: string[];
  tips: string[];
  aiExplanation: string;
  recommendation: string;
}

const PLATFORMS: { id: SocialPlatform; hosts: string[]; pattern: RegExp }[] = [
  { id: "facebook", hosts: ["facebook.com", "fb.com"], pattern: /facebook\.com\/(profile\.php\?id=\d+|[a-zA-Z0-9.]+)\/?$/i },
  { id: "instagram", hosts: ["instagram.com"], pattern: /instagram\.com\/([a-zA-Z0-9._]+)\/?$/i },
  { id: "tiktok", hosts: ["tiktok.com"], pattern: /tiktok\.com\/@([a-zA-Z0-9._]+)\/?$/i },
  { id: "x", hosts: ["twitter.com", "x.com"], pattern: /(twitter|x)\.com\/([a-zA-Z0-9_]+)\/?$/i },
];

export function parseSocialProfile(input: string): { platform: SocialPlatform; username: string; url: string } | null {
  let url = input.trim();
  if (!url.startsWith("http")) url = `https://${url}`;
  try {
    const parsed = new URL(url);
    for (const p of PLATFORMS) {
      if (!p.hosts.some((h) => parsed.hostname.replace("www.", "").endsWith(h))) continue;
      const m = url.match(p.pattern);
      if (m) {
        const username = m[m.length - 1];
        if (["home", "login", "explore", "settings"].includes(username.toLowerCase())) return null;
        return { platform: p.id, username, url: parsed.toString() };
      }
    }
  } catch {
    return null;
  }
  return null;
}

function scoreUsername(username: string): { fake: number; flags: string[] } {
  const flags: string[] = [];
  let fake = 0;
  if (/\d{4,}/.test(username)) { fake += 20; flags.push("MANY_NUMBERS"); }
  if (username.length > 20) { fake += 10; flags.push("LONG_USERNAME"); }
  if (/^(official|support|admin|verify|free|win|gift)/i.test(username)) { fake += 25; flags.push("IMPERSONATION_KEYWORD"); }
  if (/[_\.]{2,}/.test(username)) { fake += 10; flags.push("SUSPICIOUS_PATTERN"); }
  if (/^[a-z]+\d{6,}$/i.test(username)) { fake += 15; flags.push("BOT_PATTERN"); }
  return { fake: Math.min(50, fake), flags };
}

export function analyzeSocialProfile(
  platform: SocialPlatform,
  username: string,
  profileUrl: string,
  locale: Locale = "en"
): SocialScanResult {
  const flags: string[] = [];
  const { fake, flags: uFlags } = scoreUsername(username);
  flags.push(...uFlags);

  let privacyScore = 50;
  let activityScore = 50;
  let riskScore = fake;

  if (platform === "unknown") {
    flags.push("UNKNOWN_PLATFORM");
    riskScore += 30;
  } else {
    flags.push(`PLATFORM_${platform.toUpperCase()}`);
    privacyScore = platform === "instagram" ? 45 : platform === "facebook" ? 55 : 50;
  }

  if (profileUrl.includes("profile.php?id=")) {
    flags.push("NUMERIC_ID_PROFILE");
    riskScore += 10;
    privacyScore -= 10;
  }

  const isLikelyFake = fake >= 35 || riskScore >= 45;
  if (isLikelyFake) flags.push("LIKELY_FAKE");

  let status: ThreatStatus = "SAFE";
  if (riskScore >= 55) status = "DANGEROUS";
  else if (riskScore >= 30) status = "SUSPICIOUS";

  const tips =
    locale === "ar"
      ? [
          "لا ترسل أموالاً أو بيانات شخصية لحسابات غير موثقة.",
          "تحقق من علامة التوثيق الرسمية داخل التطبيق وليس من الاسم فقط.",
          "ابحث عن الحساب عبر محرك بحث — الحسابات الوهمية غالباً جديدة.",
          "فعّل المصادقة الثنائية على حسابك الشخصي.",
        ]
      : [
          "Never send money or personal data to unverified accounts.",
          "Verify the official blue check inside the app, not just the display name.",
          "Search the username — fake accounts often have few search results.",
          "Enable 2FA on your own social accounts.",
        ];

  const aiExplanation =
    locale === "ar"
      ? `تحليل @${username} على ${platform}. مؤشر وهمية: ${fake}/50. خصوصية: ${privacyScore}/100.`
      : `Analysis of @${username} on ${platform}. Fake indicator: ${fake}/50. Privacy: ${privacyScore}/100.`;

  const recommendation =
    status === "DANGEROUS"
      ? locale === "ar"
        ? "احتمال عالٍ أن الحساب وهمي — لا تتفاعل."
        : "High fake probability — do not engage."
      : status === "SUSPICIOUS"
        ? locale === "ar"
          ? "تحقق يدوياً قبل التفاعل."
          : "Verify manually before engaging."
        : locale === "ar"
          ? "لا مؤشرات خطيرة — ابقَ حذراً."
          : "No major red flags — stay cautious.";

  return {
    platform,
    username,
    profileUrl,
    fakeScore: fake,
    privacyScore,
    activityScore,
    riskScore: Math.min(100, riskScore),
    status,
    isLikelyFake,
    flags,
    tips,
    aiExplanation,
    recommendation,
  };
}
