import type { Locale } from "@/lib/i18n/config";
import type { ThreatStatus } from "@/lib/threatScorer";
import { sanitizeUrl } from "@/utils/sanitize";
import { analyzeDomain } from "@/services/domainIntel";
import { scanUrl } from "@/services/virusTotal";
import { analyzeUrlFile } from "@/lib/ai/analyzer";

const RISKY_EXTENSIONS = [
  ".exe", ".msi", ".bat", ".cmd", ".scr", ".pif", ".com", ".apk", ".dmg", ".pkg",
  ".deb", ".rpm", ".jar", ".vbs", ".ps1", ".hta", ".dll", ".iso", ".rar", ".7z",
];

const HIGH_RISK_EXTENSIONS = [".exe", ".msi", ".bat", ".scr", ".apk", ".vbs", ".ps1", ".hta"];

export interface SafeDownloadResult {
  url: string;
  filename: string | null;
  extension: string | null;
  isDirectDownload: boolean;
  score: number;
  status: ThreatStatus;
  reputation: number;
  flags: string[];
  urlAnalysis: { malicious: number; suspicious: number; harmless: number };
  aiExplanation: string;
  recommendation: string;
  checks: { label: string; passed: boolean; detail: string }[];
}

function extractFilename(url: string): { filename: string | null; ext: string | null } {
  try {
    const p = new URL(url);
    const path = decodeURIComponent(p.pathname);
    const last = path.split("/").pop() ?? "";
    if (!last || !last.includes(".")) return { filename: null, ext: null };
    const ext = last.slice(last.lastIndexOf(".")).toLowerCase();
    return { filename: last, ext };
  } catch {
    return { filename: null, ext: null };
  }
}

export async function analyzeDownloadLink(url: string, locale: Locale = "en"): Promise<SafeDownloadResult> {
  const safe = sanitizeUrl(url);
  const { filename, ext } = extractFilename(safe);
  const flags: string[] = [];
  let score = 10;
  const checks: SafeDownloadResult["checks"] = [];

  const parsed = new URL(safe);
  if (/^\d+\.\d+\.\d+\.\d+$/.test(parsed.hostname)) {
    flags.push("IP_HOST");
    score += 25;
    checks.push({ label: "Domain uses IP address", passed: false, detail: parsed.hostname });
  } else {
    checks.push({ label: "Valid domain name", passed: true, detail: parsed.hostname });
  }

  if (["bit.ly", "tinyurl.com", "t.co", "goo.gl", "ow.ly", "is.gd"].some((s) => parsed.hostname.includes(s))) {
    flags.push("URL_SHORTENER");
    score += 20;
    checks.push({ label: "Not a URL shortener", passed: false, detail: parsed.hostname });
  } else {
    checks.push({ label: "Direct link (no shortener)", passed: true, detail: "OK" });
  }

  const isDirectDownload = Boolean(ext && RISKY_EXTENSIONS.includes(ext));
  if (ext && HIGH_RISK_EXTENSIONS.includes(ext)) {
    flags.push("HIGH_RISK_EXTENSION");
    score += 35;
    checks.push({ label: "Safe file extension", passed: false, detail: ext });
  } else if (ext && RISKY_EXTENSIONS.includes(ext)) {
    flags.push("RISKY_EXTENSION");
    score += 20;
    checks.push({ label: "Safe file extension", passed: false, detail: ext });
  } else if (ext) {
    checks.push({ label: "File extension check", passed: true, detail: ext });
  } else {
    checks.push({ label: "Direct download detected", passed: false, detail: "No file extension in URL" });
    score += 5;
  }

  if (!parsed.protocol.startsWith("https")) {
    flags.push("NO_HTTPS");
    score += 15;
    checks.push({ label: "HTTPS encryption", passed: false, detail: "HTTP only" });
  } else {
    checks.push({ label: "HTTPS encryption", passed: true, detail: "Secure" });
  }

  let reputation = 70;
  try {
    const intel = await analyzeDomain(parsed.hostname, locale);
    reputation = intel.reputation;
    score += Math.max(0, intel.score);
    flags.push(...intel.flags.slice(0, 3));
    checks.push({
      label: "Domain reputation",
      passed: intel.reputation >= 50,
      detail: `${intel.reputation}/100 — ${intel.age}`,
    });
  } catch {
    checks.push({ label: "Domain reputation", passed: false, detail: "Could not verify" });
    score += 10;
  }

  let urlAnalysis = { malicious: 0, suspicious: 0, harmless: 0 };
  try {
    const vt = await scanUrl(safe, locale);
    urlAnalysis = {
      malicious: vt.maliciousCount,
      suspicious: vt.suspiciousCount,
      harmless: vt.harmlessCount,
    };
    score += vt.score;
    checks.push({
      label: "Global threat scan",
      passed: vt.status === "SAFE",
      detail: `${vt.maliciousCount} malicious, ${vt.suspiciousCount} suspicious`,
    });
  } catch {
    checks.push({ label: "Global threat scan", passed: true, detail: "Heuristic only" });
  }

  score = Math.min(100, score);
  let status: ThreatStatus = "SAFE";
  if (score >= 65 || urlAnalysis.malicious > 0) status = "DANGEROUS";
  else if (score >= 30 || urlAnalysis.suspicious > 0) status = "SUSPICIOUS";

  const ai = analyzeUrlFile(status, score, urlAnalysis.malicious, urlAnalysis.suspicious, urlAnalysis.harmless, "url", safe, locale);
  const explanation =
    locale === "ar"
      ? `تحليل رابط التحميل: ${filename ?? "غير محدد"}. ${flags.length ? `علامات: ${flags.join(", ")}.` : ""} ${ai.explanation}`
      : `Download analysis: ${filename ?? "unknown"}. ${flags.length ? `Flags: ${flags.join(", ")}.` : ""} ${ai.explanation}`;

  return {
    url: safe,
    filename,
    extension: ext,
    isDirectDownload,
    score,
    status,
    reputation,
    flags,
    urlAnalysis,
    aiExplanation: explanation,
    recommendation: ai.recommendation,
    checks,
  };
}
