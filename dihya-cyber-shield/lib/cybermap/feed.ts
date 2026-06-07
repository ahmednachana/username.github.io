import type { Locale } from "@/lib/i18n/config";
import type { ThreatStatus } from "@/lib/threatScorer";

export type ThreatCategory = "phishing" | "financial_fraud" | "malware" | "ransomware" | "scam" | "news";

export interface LocalizedText {
  en: string;
  ar: string;
  rif: string;
}

export interface CyberMapEvent {
  id: string;
  lat: number;
  lng: number;
  category: ThreatCategory;
  severity: "critical" | "high" | "medium";
  region: string;
  title: LocalizedText;
  description: LocalizedText;
  timestamp: string;
}

function L(en: string, ar: string, rif: string): LocalizedText {
  return { en, ar, rif };
}

export function getCyberMapFeed(): CyberMapEvent[] {
  const now = Date.now();
  const hoursAgo = (h: number) => new Date(now - h * 3600000).toISOString();

  return [
    { id: "1", lat: 40.7, lng: -74.0, category: "phishing", severity: "high", region: "North America", title: L("Bank phishing wave", "موجة تصيد بنكي", "Phishing banki"), description: L("Fake login pages targeting mobile banking.", "صفحات تسجيل دخول مزيفة.", "Login ibedren."), timestamp: hoursAgo(2) },
    { id: "2", lat: 51.5, lng: -0.1, category: "financial_fraud", severity: "critical", region: "Europe", title: L("Investment scam SMS", "احتيال استثمار SMS", "Scam SMS"), description: L("Crypto fraud via SMS links.", "احتيال عملات عبر SMS.", "Scam crypto."), timestamp: hoursAgo(5) },
    { id: "3", lat: 33.5, lng: -7.6, category: "scam", severity: "high", region: "Africa", title: L("WhatsApp job scam", "احتيال وظائف واتساب", "Scam WhatsApp"), description: L("Fake remote job offers.", "عروض عمل مزيفة.", "Tyira ibedren."), timestamp: hoursAgo(8) },
    { id: "4", lat: 25.0, lng: 55.3, category: "phishing", severity: "medium", region: "Middle East", title: L("Delivery SMS phishing", "تصيد التوصيل", "Phishing delivery"), description: L("Fake courier links.", "روابط توصيل مزيفة.", "Links ibedren."), timestamp: hoursAgo(12) },
    { id: "5", lat: 35.6, lng: 139.7, category: "malware", severity: "critical", region: "Asia", title: L("Android trojan", "trojan أندرويد", "Trojan"), description: L("Malicious APKs as utilities.", "APK خبيثة.", "APK ibedren."), timestamp: hoursAgo(3) },
    { id: "6", lat: -23.5, lng: -46.6, category: "financial_fraud", severity: "high", region: "South America", title: L("PIX payment fraud", "احتيال PIX", "Fraud PIX"), description: L("Social engineering on payments.", "هندسة اجتماعية.", "Scam payment."), timestamp: hoursAgo(6) },
    { id: "7", lat: 48.8, lng: 2.3, category: "ransomware", severity: "critical", region: "Europe", title: L("Ransomware on SMBs", "فدية على الشركات", "Ransomware"), description: L("Attacks on small businesses.", "هجمات فدية.", "Ransomware."), timestamp: hoursAgo(18) },
    { id: "8", lat: 31.2, lng: 29.9, category: "scam", severity: "medium", region: "Africa", title: L("Impersonation scams", "انتحال شخصية", "Impersonation"), description: L("Fake verified accounts.", "حسابات مزيفة.", "Accounts ibedren."), timestamp: hoursAgo(24) },
    { id: "9", lat: 1.3, lng: 103.8, category: "phishing", severity: "high", region: "Asia", title: L("E-commerce phishing", "تصيد متاجر", "Phishing shops"), description: L("Clone stores stealing cards.", "متاجر مزيفة.", "Stores ibedren."), timestamp: hoursAgo(4) },
    { id: "10", lat: 52.5, lng: 13.4, category: "news", severity: "medium", region: "Europe", title: L("Zero-day patch", "تصحيح zero-day", "Zero-day"), description: L("Critical browser update.", "تحديث متصفح حرج.", "Update browser."), timestamp: hoursAgo(1) },
    { id: "11", lat: 34.0, lng: -6.8, category: "scam", severity: "high", region: "Morocco", title: L("Lottery WhatsApp scam", "احتيال اليانصيب", "Scam lottery"), description: L("Fake prize via WhatsApp.", "جوائز مزيفة.", "Scam WhatsApp."), timestamp: hoursAgo(7) },
    { id: "12", lat: 37.8, lng: -122.4, category: "malware", severity: "high", region: "North America", title: L("Stealer malware", "برمجيات سرقة", "Stealers"), description: L("Spread via cracked software.", "برامج مقرصنة.", "Cracked software."), timestamp: hoursAgo(9) },
  ];
}

export function tr(text: LocalizedText, locale: Locale): string {
  return text[locale] ?? text.en;
}

export const CATEGORY_COLORS: Record<ThreatCategory, string> = {
  phishing: "#2B7EFE",
  financial_fraud: "#FF3A4D",
  malware: "#FFB74D",
  ransomware: "#FF3A4D",
  scam: "#6C3BFF",
  news: "#00E5A0",
};

export function projectLatLng(lat: number, lng: number, w: number, h: number) {
  return { x: ((lng + 180) / 360) * w, y: ((90 - lat) / 180) * h };
}
