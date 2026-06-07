import type { Locale } from "@/lib/i18n/config";

interface KBEntry {
  keywords: string[];
  responses: Record<Locale, string>;
}

const ENTRIES: KBEntry[] = [
  {
    keywords: ["phishing", "تصيد", "tɣellist", "scam", "احتيال"],
    responses: {
      en: "Phishing attacks trick you into revealing credentials via fake emails or sites. Always verify URLs, check sender addresses, and never click suspicious links. Use AY's URL Scanner and Scam Detector.",
      ar: "هجمات التصيد تخدعك لكشف بياناتك عبر رسائل أو مواقع مزيفة. تحقق دائماً من الروابط وعناوين المُرسِل. استخدم ماسح URL وكاشف الاحتيال في AY.",
      rif: "Tɣellist tettak-d ad tefkiḍ isefka s yimaylen neɣ ismalen n uqbiḍ. Senqed URLs yezwar. Seqdec AY URL Scanner.",
    },
  },
  {
    keywords: ["password", "كلمة المرور", "awal", "awal ufer", "strong password"],
    responses: {
      en: "Use 12+ characters with uppercase, lowercase, numbers, and symbols. Avoid common words. Use a password manager. Test strength in AY Password Security Center — analysis runs locally, never stored.",
      ar: "استخدم 12+ حرفاً مع أحرف كبيرة وصغيرة وأرقام ورموز. تجنب الكلمات الشائعة. استخدم مدير كلمات مرور. اختبر القوة في مركز AY — التحليل محلي ولا يُخزَّن.",
      rif: "Seqdec 12+ isekkilen s umeqran, unumer, d yizamulen. Seqdec Password Security Center n AY.",
    },
  },
  {
    keywords: ["wifi", "واي فاي", "wireless", "network", "شبكة"],
    responses: {
      en: "Avoid open WiFi for sensitive tasks. Verify SSID spelling to prevent evil-twin attacks. Prefer WPA3/WPA2. Use AY WiFi Risk Analyzer before connecting.",
      ar: "تجنب WiFi المفتوح للمهام الحساسة. تحقق من اسم الشبكة لمنع هجمات التوأم الشرير. استخدم WPA3/WPA2. استخدم محلل WiFi في AY.",
      rif: "Ur ttuɣ ara ɣer WiFi yeldin i wawalen iɣerranen. Seqdec AY WiFi Analyzer.",
    },
  },
  {
    keywords: ["qr", "code", "بارcode", "رمز"],
    responses: {
      en: "QR codes can hide malicious URLs. Never scan unknown QR codes blindly. Upload to AY QR Security Analyzer — we decode and scan the URL for threats.",
      ar: "رموز QR قد تخفي روابط خبيثة. لا تمسح رموز مجهولة. ارفعها إلى محلل QR في AY لفك الترميز وفحص الرابط.",
      rif: "QR codes zemren ad ᵢẓẓer URLs iɣerranen. Seqdec AY QR Analyzer.",
    },
  },
  {
    keywords: ["email", "header", "spf", "dkim", "dmarc", "بريد"],
    responses: {
      en: "Email authentication uses SPF, DKIM, and DMARC to verify senders. Paste headers into AY Email Header Analyzer to detect spoofing and phishing.",
      ar: "مصادقة البريد تستخدم SPF وDKIM وDMARC. الصق الرؤوس في محلل AY لكشف الانتحال والتصيد.",
      rif: "SPF, DKIM, DMARC sennan imaylen. Seqdec AY Email Analyzer.",
    },
  },
  {
    keywords: ["virus", "malware", "فيروس", "malware", "file", "ملف"],
    responses: {
      en: "Never open suspicious attachments. Check file hashes with AY File Scanner (SHA256) against global threat databases before executing unknown files.",
      ar: "لا تفتح مرفقات مشبوهة. افحص تجزئة الملف SHA256 عبر ماسح AY قبل تشغيل ملفات مجهولة.",
      rif: "Ur ttuɣ ara ad teldin ifuyla iɣerranen. Seqdec AY File Scanner.",
    },
  },
  {
    keywords: ["hello", "hi", "help", "مرحب", "salam", "azul"],
    responses: {
      en: "Hello! I'm AY Security Assistant. Ask about phishing, passwords, WiFi, QR codes, email security, or best practices. Available in English, Arabic, and Tarifit.",
      ar: "مرحباً! أنا مساعد AY الأمني. اسأل عن التصيد، كلمات المرور، WiFi، QR، أمان البريد، أو أفضل الممارسات.",
      rif: "Azul! Nekk d AY Security Assistant. Suter ɣef tɣellist, awalen ufer, WiFi, QR, d tameddit.",
    },
  },
];

const DEFAULT: Record<Locale, string> = {
  en: "I can help with cybersecurity questions: phishing, passwords, WiFi safety, QR codes, email headers, and best practices. Try asking a specific question or use our security tools in the Tools section.",
  ar: "يمكنني المساعدة في أسئلة الأمن السيبراني: التصيد، كلمات المرور، WiFi، QR، رؤوس البريد. جرّب سؤالاً محدداً أو استخدم أدوات الأمان.",
  rif: "Tzemreɣ ad tissuter ɣef tɣellist, awalen ufer, WiFi, QR. Seqdec isental n AY.",
};

export function getAssistantResponse(message: string, locale: Locale): string {
  const lower = message.toLowerCase();
  for (const entry of ENTRIES) {
    if (entry.keywords.some((k) => lower.includes(k.toLowerCase()))) {
      return entry.responses[locale] ?? entry.responses.en;
    }
  }
  return DEFAULT[locale] ?? DEFAULT.en;
}
