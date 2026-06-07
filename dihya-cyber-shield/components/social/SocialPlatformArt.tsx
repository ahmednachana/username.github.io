/** Cinematic platform illustrations — recovery & social security theme */

import { useId } from "react";
import type { ReactNode } from "react";

export type SocialPlatformId = "facebook" | "instagram" | "gmail" | "whatsapp" | "tiktok" | "x";

const SIZE_MAP = { sm: 48, md: 72, lg: 96, hero: 128 } as const;

type Size = keyof typeof SIZE_MAP;

function ShieldBadge({ x, y, s = 18 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <path
        d={`M${s / 2} 0 L${s} ${s * 0.28} V${s * 0.62} Q${s / 2} ${s} 0 ${s * 0.62} V${s * 0.28} Z`}
        fill="#00E5A0"
        opacity="0.95"
      />
      <path
        d={`M${s * 0.32} ${s * 0.48} L${s * 0.44} ${s * 0.6} L${s * 0.68} ${s * 0.34}`}
        stroke="#0A0C10"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  );
}

function ScanLines() {
  return (
    <g opacity="0.12">
      {[25, 45, 65, 85].map((y) => (
        <line key={y} x1="0" y1={y} x2="100" y2={y} stroke="#2B7EFE" strokeWidth="0.5" />
      ))}
    </g>
  );
}

function FacebookArt({ uid }: { uid: string }) {
  const bg = `${uid}-fb-bg`;
  const glow = `${uid}-fb-glow`;
  return (
    <>
      <defs>
        <linearGradient id={bg} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1877F2" />
          <stop offset="100%" stopColor="#0d4a9e" />
        </linearGradient>
        <filter id={glow}>
          <feGaussianBlur stdDeviation="2" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      <rect width="100" height="100" rx="18" fill="#0A1628" />
      <ScanLines />
      <circle cx="50" cy="48" r="30" fill={`url(#${bg})`} filter={`url(#${glow})`} />
      <text x="50" y="58" textAnchor="middle" fill="#fff" fontSize="38" fontWeight="700" fontFamily="Arial, sans-serif">f</text>
      <ShieldBadge x={68} y={8} s={22} />
    </>
  );
}

function InstagramArt({ uid }: { uid: string }) {
  const ring = `${uid}-ig-ring`;
  return (
    <>
      <defs>
        <linearGradient id={ring} x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#F58529" />
          <stop offset="35%" stopColor="#DD2A7B" />
          <stop offset="65%" stopColor="#8134AF" />
          <stop offset="100%" stopColor="#515BD4" />
        </linearGradient>
      </defs>
      <rect width="100" height="100" rx="18" fill="#0A1628" />
      <ScanLines />
      <rect x="22" y="22" width="56" height="56" rx="16" fill="none" stroke={`url(#${ring})`} strokeWidth="5" />
      <circle cx="50" cy="50" r="14" fill="none" stroke={`url(#${ring})`} strokeWidth="4" />
      <circle cx="68" cy="32" r="5" fill="#F58529" />
      <ShieldBadge x={68} y={8} s={22} />
    </>
  );
}

function GmailArt() {
  return (
    <>
      <rect width="100" height="100" rx="18" fill="#0A1628" />
      <ScanLines />
      <path d="M18 32 L50 52 L82 32 V72 H18 Z" fill="#fff" opacity="0.95" />
      <path d="M18 32 L50 52 L82 32" fill="none" stroke="#EA4335" strokeWidth="3" />
      <path d="M18 32 V72 H32 V48" fill="#4285F4" />
      <path d="M82 32 V72 H68 V48" fill="#34A853" />
      <path d="M32 48 H68 V72 H32 Z" fill="#FBBC05" opacity="0.85" />
      <ShieldBadge x={68} y={8} s={22} />
    </>
  );
}

function WhatsAppArt({ uid }: { uid: string }) {
  const bg = `${uid}-wa-bg`;
  return (
    <>
      <defs>
        <linearGradient id={bg} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#25D366" />
          <stop offset="100%" stopColor="#128C7E" />
        </linearGradient>
      </defs>
      <rect width="100" height="100" rx="18" fill="#0A1628" />
      <ScanLines />
      <circle cx="50" cy="50" r="34" fill={`url(#${bg})`} />
      <path
        d="M38 58 c-2-4-3-8-3-12 a18 18 0 1 1 36 0 c0 10-8 18-18 18 c-4 0-8-1-12-3 l-3 1 1-3 z"
        fill="#fff"
        transform="translate(0, -2)"
      />
      <path
        d="M44 46 l4 8 8-14"
        stroke="#25D366"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <ShieldBadge x={68} y={8} s={22} />
    </>
  );
}

function TikTokArt() {
  const note =
    "M58 24 v28 c0 6-5 11-11 11 s-11-5-11-11 5-11 11-11 c1 0 2 0 3 0 v-8 c-1 0-2 0-3 0 C28 33 20 41 20 52 s8 19 19 19 19-8 19-19 V30 h12 c2 4 6 7 11 7 v-10 c-7 0-13-4-16-10 z";
  return (
    <>
      <rect width="100" height="100" rx="18" fill="#0A1628" />
      <ScanLines />
      <path d={note} fill="#fff" />
      <path d={note} fill="#25F4EE" transform="translate(-3, -2)" opacity="0.85" />
      <path d={note} fill="#FE2C55" transform="translate(3, 2)" opacity="0.85" />
      <ShieldBadge x={68} y={8} s={22} />
    </>
  );
}

function XArt() {
  return (
    <>
      <rect width="100" height="100" rx="18" fill="#0A1628" />
      <ScanLines />
      <circle cx="50" cy="50" r="34" fill="#fff" />
      <path d="M38 36 L62 64 M62 36 L38 64" stroke="#0A0C10" strokeWidth="6" strokeLinecap="round" />
      <ShieldBadge x={68} y={8} s={22} />
    </>
  );
}

const ART: Record<SocialPlatformId, (uid: string) => ReactNode> = {
  facebook: (uid) => <FacebookArt uid={uid} />,
  instagram: (uid) => <InstagramArt uid={uid} />,
  gmail: () => <GmailArt />,
  whatsapp: (uid) => <WhatsAppArt uid={uid} />,
  tiktok: () => <TikTokArt />,
  x: () => <XArt />,
};

const GLOW_CLASS: Record<SocialPlatformId, string> = {
  facebook: "platform-glow-fb",
  instagram: "platform-glow-ig",
  gmail: "platform-glow-gmail",
  whatsapp: "platform-glow-wa",
  tiktok: "platform-glow-tt",
  x: "platform-glow-x",
};

export function SocialPlatformArt({
  platform,
  size = "md",
  glow = true,
  className = "",
}: {
  platform: SocialPlatformId;
  size?: Size;
  glow?: boolean;
  className?: string;
}) {
  const uid = useId().replace(/:/g, "");
  const px = SIZE_MAP[size];
  const render = ART[platform];

  return (
    <div
      className={`platform-art shrink-0 overflow-hidden rounded-2xl ${glow ? GLOW_CLASS[platform] : ""} ${className}`}
      style={{ width: px, height: px }}
      aria-hidden
    >
      <svg viewBox="0 0 100 100" width={px} height={px} className="h-full w-full">
        {render(uid)}
      </svg>
    </div>
  );
}

export const SOCIAL_SCAN_PLATFORMS: { id: SocialPlatformId; label: { en: string; ar: string; rif: string } }[] = [
  { id: "facebook", label: { en: "Facebook", ar: "فيسبوك", rif: "Facebook" } },
  { id: "instagram", label: { en: "Instagram", ar: "إنستغرام", rif: "Instagram" } },
  { id: "tiktok", label: { en: "TikTok", ar: "تيك توك", rif: "TikTok" } },
  { id: "x", label: { en: "X / Twitter", ar: "إكس / تويتر", rif: "X" } },
];

export const RECOVERY_PLATFORM_IDS: SocialPlatformId[] = ["facebook", "instagram", "gmail", "whatsapp"];
