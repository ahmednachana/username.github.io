"use client";

import Link from "next/link";
import CommanderProfile from "@/components/CommanderProfile";
import HudFrame from "@/components/HudFrame";
import BinaryMarquee from "@/components/home/BinaryMarquee";
import CinematicBackdrop from "@/components/home/CinematicBackdrop";
import RadarHUD from "@/components/home/RadarHUD";
import HeroTerminal from "@/components/home/HeroTerminal";
import ThreatTicker from "@/components/home/ThreatTicker";
import { useTranslation } from "@/hooks/useTranslation";

export default function HomeHero() {
  const { t } = useTranslation();

  return (
    <section className="hero-cinematic relative -mx-4 overflow-hidden sm:-mx-6">
      <CinematicBackdrop />
      <BinaryMarquee className="relative z-10 border-b border-accent/10 bg-[var(--background)]/80 py-2 backdrop-blur-sm" />
      <ThreatTicker />

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:py-16">
        <div className="hero-layout grid gap-6">
          <HudFrame className="hero-panel overflow-hidden rounded-3xl px-5 py-8 sm:px-10 sm:py-10 xl:col-span-1">
            <div className="absolute inset-0 bg-gradient-to-br from-accent/[0.07] via-transparent to-safe/[0.05]" aria-hidden />
            <div className="hero-corner-tag absolute end-4 top-4 font-mono text-[9px] tracking-widest text-accent/40">
              NODE · AY-01
            </div>

            <div className="relative grid items-center gap-10 lg:grid-cols-[1fr_auto]">
              <div className="text-center lg:text-start">
                <div className="flex flex-wrap items-center justify-center gap-2 lg:justify-start">
                  <span className="status-pill status-pill-safe">
                    <span className="status-dot" /> {t.home.systemOnline}
                  </span>
                  <span className="status-pill status-pill-accent">{t.home.modulesCount}</span>
                  <span className="status-pill status-pill-accent hidden sm:inline-flex">
                    <span className="binary-scroll">0101010101</span>
                  </span>
                </div>

                <p className="mt-6 font-mono text-[10px] tracking-[0.5em] text-accent/80">{t.home.tagline}</p>

                <div className="mt-4 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
                  <h1 className="hero-brand text-6xl font-black sm:text-7xl lg:text-8xl">
                    <span className="ay-shake-blue inline-block">AY</span>
                  </h1>
                  <div className="hidden h-16 w-px bg-gradient-to-b from-transparent via-accent/50 to-transparent sm:block" />
                  <div className="hidden flex-col gap-1 sm:flex">
                    <span className="font-mono text-xs tracking-[0.3em] text-accent/60 binary-scroll">0101010101</span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.4em] text-muted cinematic-fade">
                      {t.boot.cinematic}
                    </span>
                  </div>
                </div>

                <p className="mt-5 text-2xl font-bold leading-snug text-[var(--foreground)] sm:text-3xl lg:max-w-xl">
                  {t.home.hero}
                </p>
                <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted lg:mx-0 mx-auto">
                  {t.home.subtitle}
                </p>

                <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
                  <a href="#quick-scan" className="hero-cta hero-cta-primary hero-cta-glow">
                    <span className="hero-cta-shine" aria-hidden />
                    {t.home.startScan}
                  </a>
                  <Link href="/protection" className="hero-cta hero-cta-danger">
                    🛡 {t.home.getProtection}
                  </Link>
                  <Link href="/browser" className="hero-cta hero-cta-outline">
                    AY Browser →
                  </Link>
                </div>

                <div className="mt-8 flex flex-wrap justify-center gap-4 lg:justify-start">
                  {[
                    { label: "URL", val: "ACTIVE" },
                    { label: "SANDBOX", val: "READY" },
                    { label: "VAULT", val: "AES-256" },
                  ].map((m) => (
                    <div key={m.label} className="hero-metric">
                      <span className="font-mono text-[9px] text-muted">{m.label}</span>
                      <span className="font-mono text-[10px] font-bold text-safe">{m.val}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative flex flex-col items-center gap-4">
                <div className="hero-profile-ring">
                  <div className="hero-profile-inner">
                    <CommanderProfile size="lg" hologram />
                  </div>
                </div>
                <div className="relative h-36 w-36 opacity-80 lg:absolute lg:-start-20 lg:bottom-0 lg:h-28 lg:w-28 lg:opacity-60">
                  <RadarHUD className="h-full w-full" />
                </div>
              </div>
            </div>
          </HudFrame>

          <HeroTerminal />
        </div>
      </div>

      <BinaryMarquee className="relative z-10 border-t border-accent/10 bg-[var(--background)]/80 py-2 backdrop-blur-sm" />
    </section>
  );
}
