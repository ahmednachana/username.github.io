import type { Locale } from "@/lib/i18n/config";

export type RecoveryPlatform = "facebook" | "instagram" | "gmail" | "whatsapp";
export type BreachType = "stolen" | "suspended" | "password";

export interface LocalizedText {
  en: string;
  ar: string;
  rif: string;
}

export interface RecoveryLink {
  label: LocalizedText;
  url: string;
  official?: boolean;
  /** Short hint shown under the link label */
  hint?: LocalizedText;
}

export interface RecoveryStep {
  title: LocalizedText;
  body: LocalizedText;
}

export interface RecoveryGuide {
  platform: RecoveryPlatform;
  breach: BreachType;
  urgency: "critical" | "high" | "medium";
  steps: RecoveryStep[];
  links: RecoveryLink[];
}

export const RECOVERY_PLATFORMS: { id: RecoveryPlatform; label: LocalizedText; icon: string }[] = [
  { id: "facebook", icon: "📘", label: { en: "Facebook", ar: "فيسبوك", rif: "Facebook" } },
  { id: "instagram", icon: "📷", label: { en: "Instagram", ar: "إنستغرام", rif: "Instagram" } },
  { id: "gmail", icon: "📧", label: { en: "Gmail / Google", ar: "جيميل / Google", rif: "Gmail" } },
  { id: "whatsapp", icon: "💬", label: { en: "WhatsApp", ar: "واتساب", rif: "WhatsApp" } },
];

export const BREACH_TYPES: { id: BreachType; label: LocalizedText; icon: string }[] = [
  { id: "stolen", icon: "🚨", label: { en: "Account stolen / hacked", ar: "سرقة / اختراق الحساب", rif: "Account yettwakkel" } },
  { id: "suspended", icon: "⛔", label: { en: "Account suspended / disabled", ar: "تعليق / تعطيل الحساب", rif: "Account yettḥbes" } },
  { id: "password", icon: "🔑", label: { en: "Password compromised", ar: "اختراق كلمة المرور", rif: "Awal ufer yettwakkel" } },
];

function L(en: string, ar: string, rif: string): LocalizedText {
  return { en, ar, rif };
}

/** Primary one-click recovery entry per platform */
export const PRIMARY_RECOVERY_LINKS: Record<RecoveryPlatform, RecoveryLink> = {
  facebook: {
    label: L("Recover hacked Facebook", "استرجاع فيسبوك المخترق", "Aɣer Facebook"),
    url: "https://www.facebook.com/hacked",
    official: true,
    hint: L("Official Meta recovery flow", "مسار الاسترجاع الرسمي من ميتا", "Asenfar amedya n Meta"),
  },
  instagram: {
    label: L("Instagram account help", "مساعدة حساب إنستغرام", "Tallelt Instagram"),
    url: "https://help.instagram.com/149138782080036",
    official: true,
    hint: L("Hacked or compromised account", "حساب مخترق أو مسروق", "Account yettwakkel"),
  },
  gmail: {
    label: L("Google Account Recovery", "استرجاع حساب Google", "Aɣer Google"),
    url: "https://accounts.google.com/signin/recovery",
    official: true,
    hint: L("Gmail & Google services", "جيميل وخدمات Google", "Gmail d Google"),
  },
  whatsapp: {
    label: L("Stolen WhatsApp account", "واتساب مسروق / مخترق", "WhatsApp yettwakkel"),
    url: "https://faq.whatsapp.com/1962357493798662",
    official: true,
    hint: L("Re-register your number", "إعادة تسجيل رقمك", "Rmed n uṭṭun"),
  },
};

/** All official links grouped by platform — always shown in the UI */
export const PLATFORM_OFFICIAL_LINKS: Record<RecoveryPlatform, RecoveryLink[]> = {
  facebook: [
    PRIMARY_RECOVERY_LINKS.facebook,
    { label: L("Facebook Help Center", "مركز مساعدة فيسبوك", "Help Center Facebook"), url: "https://www.facebook.com/help", official: true, hint: L("Guides & FAQs", "أدلة وأسئلة شائعة", "Tutlayin d FAQs") },
    { label: L("Security & Login Settings", "إعدادات الأمان وتسجيل الدخول", "Iɣewwaṛen n uɣellus"), url: "https://www.facebook.com/settings?tab=security", official: true, hint: L("Sessions, 2FA, alerts", "الجلسات، 2FA، التنبيهات", "Sessions, 2FA") },
    { label: L("Meta Accounts Center", "مركز حسابات Meta", "Accounts Center Meta"), url: "https://accountscenter.facebook.com/", official: true, hint: L("Linked apps & passwords", "التطبيقات وكلمات المرور", "Apps d passwords") },
    { label: L("Report compromised account", "الإبلاغ عن حساب مخترق", "Report account"), url: "https://www.facebook.com/help/contact/571927352693235", official: true },
    { label: L("Appeal disabled account", "استئناف حساب معطّل", "Appeal account"), url: "https://www.facebook.com/help/contact/260749603972907", official: true },
    { label: L("Forgot password", "نسيت كلمة المرور", "Forgot password"), url: "https://www.facebook.com/login/identify", official: true },
  ],
  instagram: [
    PRIMARY_RECOVERY_LINKS.instagram,
    { label: L("Instagram Help Center", "مركز مساعدة إنستغرام", "Help Center Instagram"), url: "https://help.instagram.com/", official: true },
    { label: L("Password reset", "إعادة تعيين كلمة المرور", "Reset password"), url: "https://www.instagram.com/accounts/password/reset/", official: true },
    { label: L("Report impersonation", "الإبلاغ عن انتحال شخصية", "Report impersonation"), url: "https://help.instagram.com/584460014987111", official: true },
    { label: L("Disabled accounts help", "مساعدة الحسابات المعطّلة", "Disabled accounts"), url: "https://help.instagram.com/596031520070300", official: true },
    { label: L("Report a problem (in app)", "الإبلاغ عن مشكلة (في التطبيق)", "Report problem"), url: "https://help.instagram.com/383006378697044", official: true },
  ],
  gmail: [
    PRIMARY_RECOVERY_LINKS.gmail,
    { label: L("Gmail — hacked account help", "جيميل — مساعدة الحساب المخترق", "Gmail hacked help"), url: "https://support.google.com/mail/answer/79616", official: true },
    { label: L("Security Checkup", "فحص الأمان", "Security Checkup"), url: "https://myaccount.google.com/security-checkup", official: true, hint: L("Review devices & access", "راجع الأجهزة والوصول", "Senqed ibenkan") },
    { label: L("Google Security settings", "إعدادات أمان Google", "Security Google"), url: "https://myaccount.google.com/security", official: true },
    { label: L("Recent device activity", "نشاط الأجهزة الأخير", "Device activity"), url: "https://myaccount.google.com/device-activity", official: true },
    { label: L("Change Google password", "تغيير كلمة مرور Google", "Change password"), url: "https://myaccount.google.com/signinoptions/password", official: true },
    { label: L("Google Account Help", "مساعدة حساب Google", "Google Help"), url: "https://support.google.com/accounts/", official: true },
    { label: L("Report phishing to Google", "الإبلاغ عن تصيد لـ Google", "Report phishing"), url: "https://safebrowsing.google.com/safebrowsing/report_phish/", official: true },
  ],
  whatsapp: [
    PRIMARY_RECOVERY_LINKS.whatsapp,
    { label: L("Two-step verification", "التحقق بخطوتين", "2-step verify"), url: "https://faq.whatsapp.com/596411966315060", official: true, hint: L("PIN protection", "حماية برمز PIN", "PIN protection") },
    { label: L("Lost or stolen phone", "هاتف مفقود أو مسروق", "Phone yettwakkel"), url: "https://faq.whatsapp.com/general/1220022477591", official: true },
    { label: L("Keep your account safe", "حافظ على أمان حسابك", "Ḥrez account"), url: "https://faq.whatsapp.com/general/account-and-profile/how-to-keep-your-account-safe", official: true },
    { label: L("WhatsApp Security", "أمان واتساب", "WhatsApp Security"), url: "https://www.whatsapp.com/security", official: true },
    { label: L("Contact WhatsApp support", "تواصل مع دعم واتساب", "Contact WhatsApp"), url: "https://www.whatsapp.com/contact", official: true },
  ],
};

export const RECOVERY_GUIDES: RecoveryGuide[] = [
  {
    platform: "facebook", breach: "stolen", urgency: "critical",
    steps: [
      { title: L("Secure your email first", "أمّن بريدك أولاً", "Ḥrez imayl qbel"), body: L("Reset your email password and enable 2FA before recovering Facebook.", "غيّر كلمة مرور البريد وفعّل المصادقة الثنائية قبل استرجاع فيسبوك.", "Beddel awal n imayl s wali 2FA.") },
      { title: L("Use official recovery", "استخدم الاسترجاع الرسمي", "Seqdec recovery amedya"), body: L("Go to facebook.com/hacked and follow the guided flow.", "اذهب إلى facebook.com/hacked واتبع الخطوات.", "Ddu ar facebook.com/hacked.") },
      { title: L("Review active sessions", "راجع الجلسات النشطة", "Senqed sessions"), body: L("After recovery, log out all devices and change password.", "بعد الاسترجاع، أخرج من كل الأجهزة وغيّر كلمة المرور.", "Sekkes akk ibenkan.") },
    ],
    links: [
      { label: L("Facebook Hacked Help", "مساعدة الاختراق — فيسبوك", "Facebook Hacked"), url: "https://www.facebook.com/hacked", official: true },
      { label: L("Report compromised account", "الإبلاغ عن حساب مخترق", "Report account"), url: "https://www.facebook.com/help/contact/571927352693235", official: true },
      { label: L("Security & Login Settings", "إعدادات الأمان", "Security settings"), url: "https://www.facebook.com/settings?tab=security", official: true },
      { label: L("Meta Accounts Center", "مركز حسابات Meta", "Accounts Center"), url: "https://accountscenter.facebook.com/", official: true },
    ],
  },
  {
    platform: "facebook", breach: "suspended", urgency: "high",
    steps: [
      { title: L("Check notification email", "تحقق من بريد الإشعارات", "Senqed imayl"), body: L("Meta often emails the reason and appeal link.", "ميتا ترسل غالباً سبب التعليق ورابط الاستئناف.", "Meta tazen imayl s tamentilt.") },
      { title: L("Submit an appeal", "قدّم استئنافاً", "Azen appeal"), body: L("Use the official appeal form with ID if requested.", "استخدم نموذج الاستئناف الرسمي مع الهوية إن طُلب.", "Seqdec appeal form.") },
    ],
    links: [
      { label: L("Appeal disabled account", "استئناف حساب معطّل", "Appeal account"), url: "https://www.facebook.com/help/contact/260749603972907", official: true },
      { label: L("Facebook Help Center", "مركز مساعدة فيسبوك", "Help Center"), url: "https://www.facebook.com/help", official: true },
    ],
  },
  {
    platform: "facebook", breach: "password", urgency: "high",
    steps: [
      { title: L("Reset password immediately", "غيّر كلمة المرور فوراً", "Beddel awal ufer"), body: L("Use forgot password from a trusted device.", "استخدم «نسيت كلمة المرور» من جهاز موثوق.", "Seqdec forgot password.") },
      { title: L("Enable 2FA", "فعّل المصادقة الثنائية", "Rmed 2FA"), body: L("Add authenticator app or security key.", "أضف تطبيق مصادقة أو مفتاح أمان.", "Rnu authenticator.") },
    ],
    links: [
      { label: L("Password reset", "إعادة تعيين كلمة المرور", "Reset password"), url: "https://www.facebook.com/login/identify", official: true },
      { label: L("Security & Login Settings", "إعدادات الأمان", "Security settings"), url: "https://www.facebook.com/settings?tab=security", official: true },
    ],
  },
  {
    platform: "instagram", breach: "stolen", urgency: "critical",
    steps: [
      { title: L("Request login link", "اطلب رابط تسجيل الدخول", "Suter login link"), body: L("Use instagram.com/accounts/password/reset on email or phone tied to account.", "استخدم إعادة التعيين على البريد أو الهاتف المرتبط.", "Seqdec reset s email/telephone.") },
      { title: L("Video selfie verification", "التحقق بالصورة", "Video selfie"), body: L("Instagram may require selfie video to confirm identity.", "قد يطلب إنستغرام فيديو سелфи للتحقق.", "Instagram yezmer video selfie.") },
    ],
    links: [
      { label: L("Instagram Help — Hacked", "مساعدة — حساب مخترق", "Instagram Hacked"), url: "https://help.instagram.com/149138782080036", official: true },
      { label: L("Password reset", "إعادة كلمة المرور", "Reset"), url: "https://www.instagram.com/accounts/password/reset/", official: true },
      { label: L("Report impersonation", "الإبلاغ عن انتحال شخصية", "Report impersonation"), url: "https://help.instagram.com/584460014987111", official: true },
    ],
  },
  {
    platform: "instagram", breach: "suspended", urgency: "high",
    steps: [{ title: L("Open appeal in app", "افتح الاستئناف في التطبيق", "Appeal deg app"), body: L("Settings → Help → Request Review.", "الإعدادات → المساعدة → طلب مراجعة.", "Settings → Help → Review.") }],
    links: [
      { label: L("Disabled accounts help", "حسابات معطّلة", "Disabled accounts"), url: "https://help.instagram.com/596031520070300", official: true },
      { label: L("Report a problem", "الإبلاغ عن مشكلة", "Report problem"), url: "https://help.instagram.com/383006378697044", official: true },
    ],
  },
  {
    platform: "instagram", breach: "password", urgency: "high",
    steps: [{ title: L("Reset via email/SMS", "إعادة التعيين عبر البريد/رسالة", "Reset s email/SMS"), body: L("Never reuse passwords from other sites.", "لا تعيد استخدام كلمات مرور مواقع أخرى.", "Ur seqdec awal ufer n yisiten nniḍen.") }],
    links: [{ label: L("Password reset", "إعادة كلمة المرور", "Reset"), url: "https://www.instagram.com/accounts/password/reset/", official: true }],
  },
  {
    platform: "gmail", breach: "stolen", urgency: "critical",
    steps: [
      { title: L("Google Account Recovery", "استرجاع حساب Google", "Google Recovery"), body: L("Visit accounts.google.com/signin/recovery.", "زر accounts.google.com/signin/recovery.", "Ddu ar Google recovery.") },
      { title: L("Check recent activity", "راجع النشاط الأخير", "Senqed activity"), body: L("Review myaccount.google.com/security for unknown devices.", "راجع myaccount.google.com/security.", "Senqed devices.") },
    ],
    links: [
      { label: L("Google Account Recovery", "استرجاع Google", "Google Recovery"), url: "https://accounts.google.com/signin/recovery", official: true },
      { label: L("Security Checkup", "فحص الأمان", "Security Checkup"), url: "https://myaccount.google.com/security-checkup", official: true },
      { label: L("Gmail hacked help", "مساعدة جيميل المخترق", "Gmail hacked"), url: "https://support.google.com/mail/answer/79616", official: true },
      { label: L("Recent device activity", "نشاط الأجهزة", "Device activity"), url: "https://myaccount.google.com/device-activity", official: true },
    ],
  },
  {
    platform: "gmail", breach: "suspended", urgency: "high",
    steps: [{ title: L("Review Google policy email", "راجع بريد Google", "Senqed imayl Google"), body: L("Appeal via the link in the suspension notice.", "استأنف عبر الرابط في إشعار التعليق.", "Appeal s link n imayl.") }],
    links: [
      { label: L("Google Account Help", "مساعدة Google", "Google Help"), url: "https://support.google.com/accounts/", official: true },
      { label: L("Appeal via notice email", "الاستئناف عبر بريد الإشعار", "Appeal s imayl"), url: "https://support.google.com/accounts/answer/40695", official: true },
    ],
  },
  {
    platform: "gmail", breach: "password", urgency: "critical",
    steps: [{ title: L("Change password + 2FA", "غيّر كلمة المرور + 2FA", "Beddel ufer + 2FA"), body: L("Use 16+ character unique password with authenticator.", "استخدم كلمة مرور فريدة 16+ حرف مع مصادقة.", "Awal ufer aṭas 16 characters.") }],
    links: [
      { label: L("Change Google password", "تغيير كلمة مرور Google", "Change password"), url: "https://myaccount.google.com/signinoptions/password", official: true },
      { label: L("Google Security settings", "إعدادات الأمان", "Security settings"), url: "https://myaccount.google.com/security", official: true },
    ],
  },
  {
    platform: "whatsapp", breach: "stolen", urgency: "critical",
    steps: [
      { title: L("Re-register immediately", "سجّل الرقم فوراً", "Rmed n uṭṭun"), body: L("Install WhatsApp with SMS verification to kick attacker out.", "ثبّت واتساب مع رسالة SMS لطرد المخترق.", "Sbed WhatsApp s SMS verification.") },
      { title: L("Warn contacts", "حذّر جهات الاتصال", "Lmed imdanen"), body: L("Post on other channels that your WhatsApp was compromised.", "انشر أن واتسابك اخترق.", "Bdu belli WhatsApp yettwakkel.") },
    ],
    links: [
      { label: L("WhatsApp — Stolen account", "واتساب — حساب مسروق", "WhatsApp stolen"), url: "https://faq.whatsapp.com/1962357493798662", official: true },
      { label: L("Two-step verification", "التحقق بخطوتين", "2-step verify"), url: "https://faq.whatsapp.com/596411966315060", official: true },
      { label: L("Lost or stolen phone", "هاتف مفقود أو مسروق", "Lost phone"), url: "https://faq.whatsapp.com/general/1220022477591", official: true },
    ],
  },
  {
    platform: "whatsapp", breach: "suspended", urgency: "medium",
    steps: [{ title: L("Review Terms violation email", "راجع بريد مخالفة الشروط", "Senqed Terms email"), body: L("Contact support if ban seems wrongful.", "تواصل مع الدعم إذا كان الحظر ظالماً.", "Contact support.") }],
    links: [
      { label: L("WhatsApp Contact", "تواصل واتساب", "WhatsApp Contact"), url: "https://www.whatsapp.com/contact", official: true },
      { label: L("WhatsApp Security", "أمان واتساب", "Security"), url: "https://www.whatsapp.com/security", official: true },
    ],
  },
  {
    platform: "whatsapp", breach: "password", urgency: "high",
    steps: [{ title: L("Enable two-step PIN", "فعّل رمز PIN بخطوتين", "Rmed PIN"), body: L("Settings → Account → Two-step verification.", "الإعدادات → الحساب → التحقق بخطوتين.", "Settings → Two-step.") }],
    links: [{ label: L("Enable 2-step verification", "تفعيل التحقق بخطوتين", "2-step"), url: "https://faq.whatsapp.com/596411966315060", official: true }],
  },
];

export function getRecoveryGuide(platform: RecoveryPlatform, breach: BreachType): RecoveryGuide | undefined {
  return RECOVERY_GUIDES.find((g) => g.platform === platform && g.breach === breach);
}

export function tr(text: LocalizedText, locale: Locale): string {
  return text[locale] ?? text.en;
}
