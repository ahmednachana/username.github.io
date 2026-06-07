import type { Locale } from "@/lib/i18n/config";

export type ProtectionTopic = "blackmail" | "threats" | "compromised" | "images";

type Guidance = Record<ProtectionTopic, string>;

const guidance: Record<Locale, Guidance> = {
  en: {
    blackmail:
      "Do not pay. Screenshot all messages, URLs, and profiles. Block the account but do not delete evidence. Change passwords on all accounts. Report to local police and platform abuse teams. Use StopNCII if intimate images are involved.",
    threats:
      "Take threats seriously. Document dates, usernames, and exact wording. Do not engage further. Enable two-factor authentication. Report to the platform and file a police report if you feel unsafe.",
    compromised:
      "Sign out all sessions immediately. Reset passwords from a clean device. Enable 2FA. Check login history and connected apps. Scan for malware. Notify contacts if the account sent suspicious messages.",
    images:
      "Do not share more content. Use StopNCII.org to create hashes of intimate images to prevent distribution. Save evidence. Report to platform abuse and local authorities. You are not alone — help is available.",
  },
  ar: {
    blackmail:
      "لا تدفع أي مبلغ. احفظ لقطات شاشة لكل الرسائل والروابط والحسابات. احظر المبتز دون حذف الأدلة. غيّر كلمات المرور. أبلغ الشرطة وفرق الإبلاغ في المنصات. استخدم StopNCII إذا تعلق الأمر بصور حميمة.",
    threats:
      "خذ التهديدات بجدية. وثّق التواريخ وأسماء المستخدمين ونص التهديد. لا تتفاعل أكثر. فعّل المصادقة الثنائية. أبلغ المنصة والشرطة إذا شعرت بعدم الأمان.",
    compromised:
      "سجّل الخروج من جميع الجلسات فوراً. غيّر كلمات المرور من جهاز نظيف. فعّل 2FA. راجع سجل الدخول والتطبيقات المرتبطة. افحص الجهاز. أخبر جهات الاتصال إذا أُرسلت رسائل مشبوهة.",
    images:
      "لا تشارك المزيد من المحتوى. استخدم StopNCII.org لحماية الصور الحميمة. احفظ الأدلة. أبلغ المنصة والسلطات المحلية. لست وحدك — المساعدة متاحة.",
  },
  rif: {
    blackmail:
      "Ur ttaǧ ad d-tzrem. Ḥrez screenshots n yiznan akk URLs. Sseḥbes amdan maca ur ttakksed ara adilla. Beddel awalen ufer. Azen i polis d teams n reporting. Seqdec StopNCII ma yella timgarin uslig.",
    threats:
      "Ṭṭaf i tthdidin s tɣawt. Sekles azemz, isemawen, d uḍris. Ur tettwad af. Rmed 2FA. Azen ar uminig d polis ma tettugiḍ ur tettarguḍ ara.",
    compromised:
      "Ffeɣ seg meṛṛa sessions. Beddel awalen ufer seg yibenk amedya. Rmed 2FA. Senqed login history. Scan i malware. Lmed imdanen ma yella iznan ibedren.",
    images:
      "Ur tettazen ara ugar n ugbur. Seqdec StopNCII.org. Ḥrez adilla. Azen ar uminig d lɣuḍa. Ur tettugiḍ d akkay — tallelt yella.",
  },
};

export function getProtectionGuidance(topic: ProtectionTopic, locale: Locale): string {
  return guidance[locale]?.[topic] ?? guidance.en[topic];
}

export const PROTECTION_TOPICS: ProtectionTopic[] = ["blackmail", "threats", "compromised", "images"];
