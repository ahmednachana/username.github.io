import Link from "next/link";
import Image from "next/image";
import { BRAND_LOGO, BRAND_NAME, BRAND_TAGLINE } from "@/lib/constants/brand";

type LogoSize = "sm" | "md" | "lg";

const SHIELD_PX: Record<LogoSize, number> = { sm: 40, md: 52, lg: 64 };

/** Shield-only mark — matches AY CYBER OS logo, crisp at any size */
export function AYShieldMark({ size = 40, className = "" }: { size?: number; className?: string }) {
  const id = `ay-shield-${size}`;
  return (
    <svg
      viewBox="0 0 100 110"
      width={size}
      height={size * 1.1}
      className={`ay-shield-mark shrink-0 ${className}`}
      aria-hidden
    >
      <defs>
        <linearGradient id={`${id}-g`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#5CFFB1" />
          <stop offset="50%" stopColor="#00E5A0" />
          <stop offset="100%" stopColor="#00B87A" />
        </linearGradient>
        <filter id={`${id}-gl`} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="2.5" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      {/* outer glow ring */}
      <path
        d="M50 6 L88 22 V52 C88 78 70 96 50 104 C30 96 12 78 12 52 V22 Z"
        fill="none"
        stroke="#00E5A0"
        strokeWidth="2.5"
        opacity="0.35"
        filter={`url(#${id}-gl)`}
      />
      {/* shield body */}
      <path
        d="M50 10 L84 24 V51 C84 74 68 91 50 98 C32 91 16 74 16 51 V24 Z"
        fill="#0A1410"
        stroke={`url(#${id}-g)`}
        strokeWidth="2"
      />
      {/* inner border */}
      <path
        d="M50 16 L78 27 V50 C78 69 65 83 50 89 C35 83 22 69 22 50 V27 Z"
        fill="none"
        stroke="#00E5A0"
        strokeWidth="0.8"
        opacity="0.45"
      />
      {/* circuit traces */}
      <path d="M32 38 H42 M58 38 H68 M50 32 V46 M38 52 H62 M44 62 H56" stroke="#00E5A0" strokeWidth="0.6" opacity="0.25" />
      <circle cx="42" cy="38" r="1.2" fill="#00E5A0" opacity="0.4" />
      <circle cx="58" cy="38" r="1.2" fill="#00E5A0" opacity="0.4" />
      {/* AY letters */}
      <text
        x="50"
        y="58"
        textAnchor="middle"
        fill={`url(#${id}-g)`}
        fontSize="26"
        fontWeight="800"
        fontFamily="Arial, Helvetica, sans-serif"
        filter={`url(#${id}-gl)`}
      >
        AY
      </text>
    </svg>
  );
}

export default function AYLogo({
  size = "md",
  showName = true,
  showTagline = false,
  className = "",
}: {
  size?: LogoSize;
  showName?: boolean;
  showTagline?: boolean;
  className?: string;
}) {
  const px = SHIELD_PX[size];

  return (
    <Link href="/" className={`group flex items-center gap-2.5 transition hover:opacity-95 ${className}`}>
      <AYShieldMark size={px} className="transition group-hover:drop-shadow-[0_0_12px_rgba(0,229,160,0.45)]" />
      {(showName || showTagline) && (
        <span className="flex min-w-0 flex-col leading-tight">
          {showName && (
            <span className="truncate font-mono text-[11px] font-black tracking-[0.14em] text-safe sm:text-xs">
              {BRAND_NAME}
            </span>
          )}
          {showTagline && (
            <span className="truncate font-mono text-[8px] tracking-wide text-muted sm:text-[9px]">
              {BRAND_TAGLINE}
            </span>
          )}
        </span>
      )}
    </Link>
  );
}

export function AYLogoInline({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-1.5 ${className}`}>
      <AYShieldMark size={22} />
      <span className="font-mono text-xs font-black tracking-wider text-safe">AY</span>
    </span>
  );
}

/** Full PNG lockup — boot screen & marketing */
export function AYLogoFull({ className = "", height = 200 }: { className?: string; height?: number }) {
  return (
    <div
      className={`relative mx-auto ${className}`}
      style={{ height, width: Math.round(height * 0.72) }}
    >
      <Image
        src={BRAND_LOGO}
        alt={`${BRAND_NAME} — ${BRAND_TAGLINE}`}
        fill
        sizes={`${height}px`}
        className="object-contain drop-shadow-[0_0_24px_rgba(0,229,160,0.25)]"
        priority
      />
    </div>
  );
}
