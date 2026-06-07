"use client";

import Link from "next/link";
import { useTranslation } from "@/hooks/useTranslation";
import HudFrame from "@/components/HudFrame";

const BENTO = [
  { href: "/recovery", icon: "🔓", span: "bento-wide", accent: "bento-danger", titleKey: "featureRecoveryTitle" as const, descKey: "featureRecoveryDesc" as const },
  { href: "/tools/download", icon: "⬇", span: "", accent: "bento-accent", titleKey: "featureDownloadTitle" as const, descKey: "featureDownloadDesc" as const },
  { href: "/cyber-map", icon: "🌍", span: "", accent: "bento-accent", titleKey: "featureCyberMapTitle" as const, descKey: "featureCyberMapDesc" as const },
  { href: "/tools/social", icon: "👤", span: "", accent: "bento-purple", titleKey: "featureSocialTitle" as const, descKey: "featureSocialDesc" as const },
  { href: "/scan/url", icon: "🔗", span: "bento-wide", accent: "bento-safe", titleKey: "featureUrlTitle" as const, descKey: "featureUrlDesc" as const },
  { href: "/browser", icon: "🌐", span: "", accent: "bento-safe", titleKey: "featureSandboxTitle" as const, descKey: "featureSandboxDesc" as const },
  { href: "/protection", icon: "🛡", span: "", accent: "bento-danger", titleKey: "getProtection" as const, descKey: "featureScamDesc" as const, useProtectionDesc: true },
  { href: "/assistant", icon: "🤖", span: "", accent: "bento-accent", titleKey: "featureAssistantTitle" as const, descKey: "featureAssistantDesc" as const },
];

export default function BentoShowcase() {
  const { t } = useTranslation();

  return (
    <div className="bento-grid grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {BENTO.map((item, i) => (
        <Link
          key={item.href}
          href={item.href}
          className={`bento-card group ${item.span} ${item.accent}`}
          style={{ animationDelay: `${i * 80}ms` }}
        >
          <HudFrame className="bento-inner h-full overflow-hidden rounded-2xl p-5 sm:p-6">
            <div className="bento-shine" aria-hidden />
            <div className="bento-icon-wrap">
              <span className="text-2xl sm:text-3xl" aria-hidden>{item.icon}</span>
            </div>
            <h3 className="mt-4 font-mono text-sm font-bold text-[var(--foreground)]">
              {item.titleKey === "getProtection" ? t.home.getProtection : t.home[item.titleKey]}
            </h3>
            <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-muted">
              {"useProtectionDesc" in item && item.useProtectionDesc ? t.protection.subtitle : t.home[item.descKey]}
            </p>
            <span className="mt-4 inline-flex items-center gap-1 font-mono text-[10px] text-accent opacity-60 transition group-hover:opacity-100">
              LAUNCH <span className="transition group-hover:translate-x-1">→</span>
            </span>
          </HudFrame>
        </Link>
      ))}
    </div>
  );
}
