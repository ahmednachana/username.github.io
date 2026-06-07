"use client";

import Link from "next/link";
import { useTranslation } from "@/hooks/useTranslation";
import BinaryMarquee from "@/components/home/BinaryMarquee";

export default function HomeCTA() {
  const { t } = useTranslation();

  return (
    <section className="home-cta-band relative overflow-hidden rounded-3xl border border-accent/20 px-6 py-12 text-center">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-accent/10 via-transparent to-safe/10" aria-hidden />
      <BinaryMarquee className="absolute top-0 left-0 right-0 opacity-30" />
      <p className="relative font-mono text-[10px] tracking-[0.4em] text-accent">AY CYBER SHIELD</p>
      <h3 className="relative mt-3 text-2xl font-black brand-gradient sm:text-3xl">{t.home.hero}</h3>
      <p className="relative mx-auto mt-3 max-w-lg text-sm text-muted">{t.home.subtitle}</p>
      <div className="relative mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/protection" className="hero-cta hero-cta-danger">
          🛡 {t.home.getProtection}
        </Link>
        <Link href="/browser" className="hero-cta hero-cta-primary hero-cta-glow">
          <span className="hero-cta-shine" aria-hidden />
          AY Browser →
        </Link>
        <Link href="/assistant" className="hero-cta hero-cta-outline">
          {t.home.askAssistant} →
        </Link>
        <Link href="/dashboard" className="hero-cta hero-cta-outline">
          {t.home.enterDashboard} →
        </Link>
      </div>
      <p className="relative mt-6 font-mono text-[10px] tracking-[0.3em] text-accent/40">0101010101 · {t.home.madeBy}</p>
    </section>
  );
}
