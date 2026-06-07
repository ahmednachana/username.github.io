"use client";

import { useState } from "react";
import GlassCard from "@/components/GlassCard";
import PageTransition from "@/components/PageTransition";
import { useTranslation } from "@/hooks/useTranslation";
import {
  RECOVERY_PLATFORMS,
  BREACH_TYPES,
  PRIMARY_RECOVERY_LINKS,
  PLATFORM_OFFICIAL_LINKS,
  getRecoveryGuide,
  tr,
  type RecoveryLink,
  type RecoveryPlatform,
  type BreachType,
} from "@/lib/recovery/guidance";
import { SocialPlatformArt, type SocialPlatformId } from "@/components/social/SocialPlatformArt";
import type { Locale } from "@/lib/i18n/config";

function ExternalIcon() {
  return (
    <svg className="h-4 w-4 shrink-0 opacity-70" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
    </svg>
  );
}

function linkHost(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

function RecoveryLinkCard({
  link,
  locale,
  t,
  variant = "default",
}: {
  link: RecoveryLink;
  locale: Locale;
  t: ReturnType<typeof useTranslation>["t"];
  variant?: "primary" | "default";
}) {
  const isPrimary = variant === "primary";

  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      className={`group flex flex-col gap-1 rounded-2xl border px-4 py-3 transition ${
        isPrimary
          ? "border-safe/50 bg-safe/10 hover:border-safe hover:bg-safe/15 hover:shadow-[0_0_24px_rgba(0,229,160,0.15)]"
          : "border-accent/25 bg-accent/5 hover:border-accent/50 hover:bg-accent/10"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            {link.official && (
              <span className="rounded-md border border-safe/40 bg-safe/10 px-2 py-0.5 font-mono text-[9px] font-bold text-safe">
                ✓ {t.recovery.officialBadge}
              </span>
            )}
            <span className={`font-mono text-sm font-bold ${isPrimary ? "text-safe" : "text-accent"}`}>
              {tr(link.label, locale)}
            </span>
          </div>
          {link.hint && (
            <p className="mt-1 text-xs text-muted">{tr(link.hint, locale)}</p>
          )}
          <p className="mt-2 truncate font-mono text-[10px] text-accent/60">{linkHost(link.url)}</p>
        </div>
        <ExternalIcon />
      </div>
      <span className={`mt-1 font-mono text-[10px] ${isPrimary ? "text-safe/80" : "text-accent/70"}`}>
        {t.recovery.openLink} →
      </span>
    </a>
  );
}

export default function AccountRecoveryCenter() {
  const { t, locale } = useTranslation();
  const [platform, setPlatform] = useState<RecoveryPlatform>("facebook");
  const [breach, setBreach] = useState<BreachType>("stolen");

  const guide = getRecoveryGuide(platform, breach);
  const platformLinks = PLATFORM_OFFICIAL_LINKS[platform];
  const urgencyColor = guide?.urgency === "critical" ? "text-danger" : guide?.urgency === "high" ? "text-warning" : "text-accent";
  const platformMeta = RECOVERY_PLATFORMS.find((p) => p.id === platform)!;

  return (
    <PageTransition>
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
        <header className="mb-8 text-center">
          <span className="inline-block rounded-full border border-accent/40 bg-accent/10 px-4 py-1 font-mono text-[10px] tracking-widest text-accent">
            🔓 {t.recovery.badge}
          </span>
          <h1 className="mt-4 text-3xl font-black brand-gradient sm:text-4xl">{t.recovery.title}</h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-muted">{t.recovery.subtitle}</p>
        </header>

        {/* Quick access — always visible at top */}
        <GlassCard glow="green" className="mb-8 border-2 border-safe/30 !p-6 sm:!p-8">
          <div className="text-center sm:text-start">
            <p className="font-mono text-xs font-bold tracking-widest text-safe">{t.recovery.quickLinks}</p>
            <p className="mt-1 text-sm text-muted">{t.recovery.quickLinksDesc}</p>
          </div>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {RECOVERY_PLATFORMS.map((p) => {
              const primary = PRIMARY_RECOVERY_LINKS[p.id];
              return (
                <a
                  key={p.id}
                  href={primary.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="recovery-quick-card group"
                >
                  <SocialPlatformArt platform={p.id as SocialPlatformId} size="hero" />
                  <div className="min-w-0 flex-1 text-start">
                    <p className="font-mono text-xs font-bold text-safe">{tr(p.label, locale)}</p>
                    <p className="mt-0.5 truncate text-xs text-muted">{tr(primary.label, locale)}</p>
                    <p className="mt-1 truncate font-mono text-[10px] text-accent/50">{linkHost(primary.url)}</p>
                  </div>
                  <ExternalIcon />
                </a>
              );
            })}
          </div>
        </GlassCard>

        <GlassCard glow="blue" className="mb-8">
          <p className="font-mono text-[10px] tracking-widest text-accent">{t.recovery.selectPlatform}</p>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {RECOVERY_PLATFORMS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setPlatform(p.id)}
                className={`flex flex-col items-center gap-3 rounded-2xl border p-4 transition ${platform === p.id ? "border-safe bg-safe/10 text-safe" : "border-dim hover:border-accent/30"}`}
              >
                <SocialPlatformArt platform={p.id as SocialPlatformId} size={platform === p.id ? "lg" : "md"} />
                <p className="font-mono text-xs font-bold">{tr(p.label, locale)}</p>
              </button>
            ))}
          </div>
        </GlassCard>

        <GlassCard glow="red" className="mb-8">
          <p className="font-mono text-[10px] tracking-widest text-danger">{t.recovery.selectBreach}</p>
          <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
            {BREACH_TYPES.map((b) => (
              <button
                key={b.id}
                type="button"
                onClick={() => setBreach(b.id)}
                className={`flex-1 rounded-xl border px-4 py-3 font-mono text-xs transition ${breach === b.id ? "border-danger bg-danger/10 text-danger" : "border-dim hover:border-danger/30"}`}
              >
                {b.icon} {tr(b.label, locale)}
              </button>
            ))}
          </div>
        </GlassCard>

        {guide && (
          <>
            <p className={`mb-4 text-center font-mono text-xs ${urgencyColor}`}>
              {t.recovery.urgency}: {guide.urgency.toUpperCase()}
            </p>

            <div className="space-y-4">
              {guide.steps.map((step, i) => (
                <GlassCard key={i} glow="green">
                  <p className="font-mono text-[10px] text-muted">{t.recovery.step} {i + 1}</p>
                  <h3 className="mt-1 font-bold text-safe">{tr(step.title, locale)}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{tr(step.body, locale)}</p>
                </GlassCard>
              ))}
            </div>

            <GlassCard glow="blue" className="mt-8 border-2 border-accent/30 !p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="font-mono text-sm font-bold text-accent">{t.recovery.officialLinks}</h3>
                  <p className="mt-1 text-xs text-muted">{t.recovery.officialLinksDesc}</p>
                </div>
                <span className="inline-flex items-center gap-2 rounded-lg border border-accent/30 bg-accent/10 px-3 py-1 font-mono text-[10px] text-accent">
                  <SocialPlatformArt platform={platform as SocialPlatformId} size="sm" glow={false} className="!rounded-lg" />
                  {tr(platformMeta.label, locale)}
                </span>
              </div>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {guide.links.map((link) => (
                  <RecoveryLinkCard key={link.url} link={link} locale={locale} t={t} variant="primary" />
                ))}
              </div>
            </GlassCard>
          </>
        )}

        {/* Full platform link directory */}
        <GlassCard glow="blue" className="mt-8 !p-6">
          <h3 className="font-mono text-sm font-bold text-accent">
            {t.recovery.allPlatformLinks} — {tr(platformMeta.label, locale)}
          </h3>
          <p className="mt-1 text-xs text-muted">{t.recovery.allPlatformLinksDesc}</p>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {platformLinks.map((link) => (
              <RecoveryLinkCard key={link.url} link={link} locale={locale} t={t} />
            ))}
          </div>
        </GlassCard>

        <GlassCard className="mt-8 border border-warning/30">
          <p className="text-sm text-muted">{t.recovery.disclaimer}</p>
        </GlassCard>
      </div>
    </PageTransition>
  );
}
