"use client";

import Link from "next/link";
import { useTranslation } from "@/hooks/useTranslation";

const FEATURES = [
  { href: "/recovery", icon: "🔓", key: "featureRecoveryTitle" as const, hover: "feature-chip-danger", num: "01" },
  { href: "/tools/download", icon: "⬇", key: "featureDownloadTitle" as const, hover: "feature-chip-accent", num: "02" },
  { href: "/cyber-map", icon: "🌍", key: "featureCyberMapTitle" as const, hover: "feature-chip-accent", num: "03" },
  { href: "/tools/social", icon: "👤", key: "featureSocialTitle" as const, hover: "feature-chip-safe", num: "04" },
  { href: "/scan/url", icon: "🔗", key: "featureUrlTitle" as const, hover: "feature-chip-safe", num: "05" },
  { href: "/browser", icon: "🌐", key: "featureSandboxTitle" as const, hover: "feature-chip-safe", num: "06" },
  { href: "/tools/scam", icon: "⚠", key: "featureScamTitle" as const, hover: "feature-chip-danger", num: "07" },
  { href: "/protection", icon: "🛡", key: "getProtection" as const, hover: "feature-chip-danger", num: "08" },
];

export default function FeatureStrip() {
  const { t } = useTranslation();

  return (
    <div className="feature-strip grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
      {FEATURES.map((f) => (
        <Link
          key={f.href}
          href={f.href}
          className={`feature-chip group ${f.hover}`}
        >
          <span className="feature-chip-num font-mono text-[9px] text-accent/30">{f.num}</span>
          <span className="text-2xl transition duration-300 group-hover:scale-110 group-hover:drop-shadow-[0_0_8px_rgba(43,126,254,0.5)]" aria-hidden>
            {f.icon}
          </span>
          <span className="font-mono text-[10px] font-bold leading-tight text-[var(--foreground)]">
            {f.key === "getProtection" ? t.home.getProtection : t.home[f.key]}
          </span>
        </Link>
      ))}
    </div>
  );
}
