import type { ThreatStatus } from "@/lib/threatScorer";

export interface PasswordAnalysis {
  score: number;
  status: ThreatStatus;
  strength: "weak" | "fair" | "good" | "strong" | "excellent";
  entropy: number;
  crackTime: string;
  length: number;
  checks: { label: string; passed: boolean }[];
  recommendations: string[];
}

const COMMON = new Set([
  "password", "123456", "12345678", "qwerty", "abc123", "monkey", "letmein",
  "dragon", "111111", "baseball", "iloveyou", "trustno1", "sunshine", "admin",
]);

function charsetSize(pw: string): number {
  let size = 0;
  if (/[a-z]/.test(pw)) size += 26;
  if (/[A-Z]/.test(pw)) size += 26;
  if (/[0-9]/.test(pw)) size += 10;
  if (/[^a-zA-Z0-9]/.test(pw)) size += 32;
  return size || 1;
}

function calcEntropy(pw: string): number {
  const size = charsetSize(pw);
  return Math.round(pw.length * Math.log2(size) * 10) / 10;
}

function formatCrackTime(entropy: number): string {
  const guesses = Math.pow(2, entropy);
  const seconds = guesses / 1e10;
  if (seconds < 1) return "< 1 second";
  if (seconds < 60) return `${Math.round(seconds)} seconds`;
  if (seconds < 3600) return `${Math.round(seconds / 60)} minutes`;
  if (seconds < 86400) return `${Math.round(seconds / 3600)} hours`;
  if (seconds < 86400 * 365) return `${Math.round(seconds / 86400)} days`;
  if (seconds < 86400 * 365 * 1000) return `${Math.round(seconds / (86400 * 365))} years`;
  return "centuries+";
}

function strengthLabel(score: number): PasswordAnalysis["strength"] {
  if (score >= 90) return "excellent";
  if (score >= 75) return "strong";
  if (score >= 55) return "good";
  if (score >= 35) return "fair";
  return "weak";
}

function statusFromScore(score: number): ThreatStatus {
  if (score >= 75) return "SAFE";
  if (score >= 45) return "SUSPICIOUS";
  return "DANGEROUS";
}

export function analyzePassword(password: string, locale: "en" | "ar" | "rif" = "en"): PasswordAnalysis {
  const pw = password;
  const len = pw.length;
  const entropy = calcEntropy(pw);
  const lower = pw.toLowerCase();

  const checks = [
    { label: locale === "ar" ? "8+ أحرف" : "8+ characters", passed: len >= 8 },
    { label: locale === "ar" ? "12+ أحرف" : "12+ characters", passed: len >= 12 },
    { label: locale === "ar" ? "حرف كبير" : "Uppercase", passed: /[A-Z]/.test(pw) },
    { label: locale === "ar" ? "حرف صغير" : "Lowercase", passed: /[a-z]/.test(pw) },
    { label: locale === "ar" ? "رقم" : "Number", passed: /[0-9]/.test(pw) },
    { label: locale === "ar" ? "رمز خاص" : "Special char", passed: /[^a-zA-Z0-9]/.test(pw) },
    { label: locale === "ar" ? "ليس شائعاً" : "Not common", passed: !COMMON.has(lower) },
    { label: locale === "ar" ? "لا تكرار" : "No repeats", passed: !/(.)\1{2,}/.test(pw) },
  ];

  let score = 0;
  score += Math.min(25, len * 2);
  score += checks.filter((c) => c.passed).length * 8;
  score += Math.min(20, entropy);
  if (COMMON.has(lower)) score -= 40;
  if (/^[0-9]+$/.test(pw)) score -= 30;
  score = Math.max(0, Math.min(100, score));

  const recommendations: string[] = [];
  if (len < 12) recommendations.push(locale === "ar" ? "استخدم 12+ حرفاً" : "Use 12+ characters");
  if (!/[A-Z]/.test(pw)) recommendations.push(locale === "ar" ? "أضف أحرفاً كبيرة" : "Add uppercase letters");
  if (!/[0-9]/.test(pw)) recommendations.push(locale === "ar" ? "أضف أرقاماً" : "Add numbers");
  if (!/[^a-zA-Z0-9]/.test(pw)) recommendations.push(locale === "ar" ? "أضف رموزاً خاصة" : "Add special characters");
  if (COMMON.has(lower)) recommendations.push(locale === "ar" ? "تجنب كلمات المرور الشائعة" : "Avoid common passwords");
  if (recommendations.length === 0) {
    recommendations.push(locale === "ar" ? "كلمة مرور قوية — استخدم مدير كلمات مرور" : "Strong password — use a password manager");
  }

  return {
    score,
    status: statusFromScore(score),
    strength: strengthLabel(score),
    entropy,
    crackTime: formatCrackTime(entropy),
    length: len,
    checks,
    recommendations,
  };
}
