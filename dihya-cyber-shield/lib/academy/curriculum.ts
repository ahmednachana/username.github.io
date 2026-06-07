import type { Locale } from "@/lib/i18n/config";

export interface QuizQuestion {
  q: Record<Locale, string>;
  options: Record<Locale, string>[];
  correct: number;
}

export interface Lesson {
  id: string;
  level: "beginner" | "intermediate";
  title: Record<Locale, string>;
  content: Record<Locale, string>;
  quiz: QuizQuestion[];
}

export const LESSONS: Lesson[] = [
  {
    id: "intro-cyber",
    level: "beginner",
    title: {
      en: "Introduction to Cybersecurity",
      ar: "مقدمة في الأمن السيبراني",
      rif: "Azwar n tɣellist n uselkim",
    },
    content: {
      en: "Cybersecurity protects systems, networks, and data from digital attacks. Key concepts: confidentiality, integrity, availability. Always verify sources before clicking links or sharing data.",
      ar: "الأمن السيبراني يحمي الأنظمة والشبكات والبيانات من الهجمات الرقمية. المفاهيم الأساسية: السرية، السلامة، التوفر. تحقق دائماً من المصادر قبل النقر أو مشاركة البيانات.",
      rif: "Tɣellist n uselkim taḥḍar imsaɣen, iẓẓa, d yisefka. Senqed aɣbal ad tenniḍ ɣef links.",
    },
    quiz: [
      {
        q: { en: "What is phishing?", ar: "ما هو التصيد؟", rif: "D acu d tɣellist?" },
        options: [
          { en: "Fake messages to steal data", ar: "رسائل مزيفة لسرقة البيانات", rif: "Isawalen n uqbiḍ" },
          { en: "A type of fish", ar: "نوع من الأسماك", rif: "Anza" },
          { en: "A firewall", ar: "جدار ناري", rif: "Firewall" },
        ],
        correct: 0,
      },
    ],
  },
  {
    id: "password-basics",
    level: "beginner",
    title: {
      en: "Password Security Basics",
      ar: "أساسيات أمان كلمات المرور",
      rif: "Tameddit n wawalen ufer",
    },
    content: {
      en: "Strong passwords are 12+ characters with mixed case, numbers, and symbols. Never reuse passwords. Use a password manager. Enable 2FA wherever possible.",
      ar: "كلمات المرور القوية 12+ حرفاً مع أحرف مختلطة وأرقام ورموز. لا تعيد استخدام كلمات المرور. استخدم مدير كلمات مرور. فعّل المصادقة الثنائية.",
      rif: "Awalen ufer iɣerranen 12+ isekkilen. Ur ttuɣ ara ad teskneḍ yiwen ufer. Seqdec password manager.",
    },
    quiz: [
      {
        q: { en: "Best password practice?", ar: "أفضل ممارسة؟", rif: "Tameddit yelhan?" },
        options: [
          { en: "Use unique 12+ char passwords", ar: "كلمات فريدة 12+ حرف", rif: "Awalen ufer 12+" },
          { en: "Use your birthday", ar: "تاريخ ميلادك", rif: "Ass n tlalit" },
          { en: "Same password everywhere", ar: "نفس كلمة المرور", rif: "Yiwen ufer" },
        ],
        correct: 0,
      },
    ],
  },
  {
    id: "phishing-awareness",
    level: "intermediate",
    title: {
      en: "Phishing Awareness",
      ar: "الوعي بالتصيد",
      rif: "Tussna n tɣellist",
    },
    content: {
      en: "Phishing uses urgency, impersonation, and fake links. Check sender email, hover over links, verify with official channels. Report suspicious messages.",
      ar: "التصيد يستخدم الاستعجال وانتحال الهوية وروابط مزيفة. تحقق من بريد المُرسِل، مرر على الروابط، تحقق عبر القنوات الرسمية.",
      rif: "Tɣellist tseqdec tɣawt, aɣellist n isem, d links n uqbiḍ. Senqed imayl n uzen.",
    },
    quiz: [
      {
        q: { en: "Red flag in email?", ar: "علامة خطر في البريد؟", rif: "Amnir n ugur?" },
        options: [
          { en: "Urgent action required + link", ar: "إجراء عاجل + رابط", rif: "Tɣawt + link" },
          { en: "Newsletter from known brand", ar: "نشرة من علامة معروفة", rif: "Newsletter" },
          { en: "Order confirmation", ar: "تأكيد طلب", rif: "Asentem n usuter" },
        ],
        correct: 0,
      },
    ],
  },
  {
    id: "wifi-safety",
    level: "intermediate",
    title: {
      en: "WiFi Safety",
      ar: "أمان WiFi",
      rif: "Taɣellist n WiFi",
    },
    content: {
      en: "Public WiFi is risky. Avoid banking on open networks. Watch for evil-twin SSIDs. Use VPN on untrusted networks. Prefer WPA3 encryption.",
      ar: "WiFi العام خطير. تجنب المعاملات البنكية على شبكات مفتوحة. احذر من SSID المزدوج. استخدم VPN. فضّل WPA3.",
      rif: "WiFi azayez iɣerran. Ur ttuɣ ara s idrimen. Seqdec VPN.",
    },
    quiz: [
      {
        q: { en: "Safest WiFi encryption?", ar: "أأمن تشفير؟", rif: "Aɣels ameɣtu?" },
        options: [
          { en: "WPA3", ar: "WPA3", rif: "WPA3" },
          { en: "Open", ar: "مفتوح", rif: "Yeldin" },
          { en: "WEP", ar: "WEP", rif: "WEP" },
        ],
        correct: 0,
      },
    ],
  },
];

export function getProgress(): Record<string, boolean> {
  if (typeof window === "undefined") return {};
  try {
    return JSON.parse(localStorage.getItem("ay-academy-progress") ?? "{}");
  } catch {
    return {};
  }
}

export function markLessonComplete(id: string) {
  const p = getProgress();
  p[id] = true;
  localStorage.setItem("ay-academy-progress", JSON.stringify(p));
}

export function getProgressPercent(): number {
  const p = getProgress();
  const done = LESSONS.filter((l) => p[l.id]).length;
  return Math.round((done / LESSONS.length) * 100);
}
