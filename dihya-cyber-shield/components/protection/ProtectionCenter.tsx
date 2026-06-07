"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import GlassCard from "@/components/GlassCard";
import PageTransition from "@/components/PageTransition";
import { useTranslation } from "@/hooks/useTranslation";
import { getProtectionGuidance, PROTECTION_TOPICS, type ProtectionTopic } from "@/lib/protection/guidance";

function ExternalIcon() {
  return (
    <svg className="h-4 w-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
    </svg>
  );
}

export default function ProtectionCenter() {
  const { t, locale } = useTranslation();
  const [activeTopic, setActiveTopic] = useState<ProtectionTopic | null>(null);
  const assistantRef = useRef<HTMLElement>(null);

  const scrollToAssistant = () => {
    assistantRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    setActiveTopic("blackmail");
  };

  return (
    <PageTransition>
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
        <header className="mb-10 text-center">
          <span className="inline-block rounded-full border border-[var(--safe)]/40 bg-[var(--safe)]/10 px-4 py-1 font-mono text-[10px] tracking-widest text-safe">
            🛡️ {t.protection.badge}
          </span>
          <h1 className="mt-4 text-3xl font-black brand-gradient sm:text-4xl">{t.protection.title}</h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-muted">{t.protection.subtitle}</p>
        </header>

        {/* Emergency */}
        <GlassCard glow="red" className="emergency-pulse mb-8 border-2 border-[var(--danger)]/40 !p-8">
          <div className="flex flex-col items-center text-center gap-4">
            <span className="text-4xl" role="img" aria-label="emergency">🚨</span>
            <h2 className="text-xl font-bold text-danger sm:text-2xl">{t.protection.emergency.title}</h2>
            <p className="max-w-xl text-sm leading-relaxed text-muted">{t.protection.emergency.desc}</p>
            <button
              type="button"
              onClick={scrollToAssistant}
              className="mt-2 w-full max-w-md rounded-2xl bg-[var(--danger)] px-8 py-4 font-mono text-base font-bold text-white shadow-[0_0_30px_rgba(255,58,77,0.4)] transition hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--danger)] sm:text-lg"
            >
              {t.protection.emergency.button}
            </button>
          </div>
        </GlassCard>

        <div className="grid gap-6 md:grid-cols-2">
          {/* StopNCII */}
          <GlassCard glow="blue" className="flex flex-col">
            <h3 className="font-mono text-lg font-bold text-accent">{t.protection.stopncii.title}</h3>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{t.protection.stopncii.desc}</p>
            <a
              href="https://stopncii.org"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-2xl border border-[var(--accent)] bg-[var(--accent)]/15 px-6 py-3 font-mono text-sm font-bold text-accent transition hover:bg-[var(--accent)]/25 hover:shadow-[0_0_20px_rgba(43,126,254,0.3)]"
            >
              {t.protection.stopncii.button}
              <ExternalIcon />
            </a>
          </GlassCard>

          {/* Morocco DGSN */}
          <GlassCard glow="green" className="flex flex-col">
            <div className="flex items-start justify-between gap-2">
              <h3 className="font-mono text-lg font-bold text-safe">{t.protection.morocco.title}</h3>
              <span className="shrink-0 rounded-lg border border-[var(--safe)]/50 bg-[var(--safe)]/10 px-2 py-1 font-mono text-[9px] text-safe">
                🇲🇦 {t.protection.morocco.badge}
              </span>
            </div>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{t.protection.morocco.desc}</p>
            <a
              href="https://www.dgsn.gov.ma"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-2xl border border-[var(--safe)] bg-[var(--safe)]/10 px-6 py-3 font-mono text-sm font-bold text-safe transition hover:bg-[var(--safe)]/20 hover:shadow-[0_0_20px_rgba(0,229,160,0.25)]"
            >
              {t.protection.morocco.button}
              <ExternalIcon />
            </a>
          </GlassCard>
        </div>

        {/* Reporting Assistant */}
        <section ref={assistantRef} className="mt-10" aria-labelledby="protection-assistant-title">
          <GlassCard glow="blue" className="!p-6 sm:!p-8">
            <h2 id="protection-assistant-title" className="font-mono text-lg font-bold text-accent">
              {t.protection.assistant.title}
            </h2>
            <p className="mt-2 text-sm text-muted">{t.protection.assistant.subtitle}</p>

            <div className="mt-6 grid gap-3 sm:grid-cols-2" role="group" aria-label={t.protection.assistant.title}>
              {PROTECTION_TOPICS.map((topic) => (
                <button
                  key={topic}
                  type="button"
                  onClick={() => setActiveTopic(topic)}
                  aria-pressed={activeTopic === topic}
                  className={`rounded-2xl border p-4 text-start transition ${
                    activeTopic === topic
                      ? "border-[var(--accent)] bg-[var(--accent)]/15 text-accent shadow-[0_0_16px_rgba(43,126,254,0.2)]"
                      : "border-dim bg-black/30 text-muted hover:border-[var(--accent)]/30 hover:text-[var(--foreground)]"
                  }`}
                >
                  <span className="font-mono text-sm">{t.protection.assistant.questions[topic]}</span>
                </button>
              ))}
            </div>

            {activeTopic && (
              <div
                className="mt-6 rounded-2xl border border-[var(--safe)]/30 bg-[var(--safe)]/5 p-5 animate-fade-in"
                role="status"
                aria-live="polite"
              >
                <p className="font-mono text-[10px] uppercase tracking-wider text-safe">{t.protection.assistant.guidanceLabel}</p>
                <p className="mt-2 text-sm leading-relaxed text-[var(--foreground)]">
                  {getProtectionGuidance(activeTopic, locale)}
                </p>
              </div>
            )}
          </GlassCard>
        </section>

        {/* Safety Checklist */}
        <GlassCard className="mt-8">
          <h2 className="font-mono text-lg font-bold text-safe">{t.protection.checklist.title}</h2>
          <ul className="mt-5 space-y-3" aria-label={t.protection.checklist.title}>
            {t.protection.checklist.items.map((item) => (
              <li key={item} className="flex items-start gap-3 rounded-xl border border-dim bg-black/20 px-4 py-3">
                <span className="mt-0.5 text-safe" aria-hidden>✓</span>
                <span className="text-sm text-[var(--foreground)]">{item}</span>
              </li>
            ))}
          </ul>
        </GlassCard>

        <p className="mt-8 text-center text-xs text-muted">{t.protection.disclaimer}</p>
      </div>
    </PageTransition>
  );
}

/** Compact banner for dashboard / home */
export function ProtectionQuickBanner({ variant = "default" }: { variant?: "default" | "compact" }) {
  const { t } = useTranslation();

  if (variant === "compact") {
    return (
      <Link
        href="/protection"
        className="group flex items-center gap-3 rounded-2xl border border-[var(--danger)]/40 bg-[var(--danger)]/10 px-4 py-3 transition hover:bg-[var(--danger)]/15 hover:shadow-[0_0_20px_rgba(255,58,77,0.2)]"
      >
        <span className="text-xl" aria-hidden>🛡️</span>
        <div className="min-w-0 flex-1">
          <p className="font-mono text-xs font-bold text-danger">{t.protection.badge}</p>
          <p className="truncate text-[10px] text-muted">{t.protection.emergency.title}</p>
        </div>
        <span className="font-mono text-xs text-danger group-hover:underline">→</span>
      </Link>
    );
  }

  return (
    <Link
      href="/protection"
      className="group block rounded-2xl border border-[var(--danger)]/30 bg-gradient-to-r from-[var(--danger)]/10 to-transparent p-5 transition hover:border-[var(--danger)]/50 hover:shadow-[0_0_24px_rgba(255,58,77,0.15)]"
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="font-mono text-[10px] tracking-widest text-danger">🛡️ {t.protection.badge}</p>
          <p className="mt-1 font-mono text-sm font-bold text-[var(--foreground)]">{t.protection.title}</p>
          <p className="mt-1 max-w-lg text-xs text-muted">{t.protection.subtitle}</p>
        </div>
        <span className="rounded-xl bg-[var(--danger)] px-5 py-2.5 font-mono text-xs font-bold text-white group-hover:brightness-110">
          {t.protection.emergency.button} →
        </span>
      </div>
    </Link>
  );
}
