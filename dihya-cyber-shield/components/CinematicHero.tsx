"use client";

import Link from "next/link";
import { useTranslation } from "@/hooks/useTranslation";
import { useSound } from "@/hooks/useSound";
import HudFrame from "@/components/HudFrame";
import CommanderProfile from "@/components/CommanderProfile";

export default function CinematicHero() {
  const { t } = useTranslation();
  const sound = useSound();

  return (
    <section className="relative py-8 sm:py-10">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,255,136,0.05)_0%,transparent_70%)]" aria-hidden />

      <HudFrame className="relative mx-auto max-w-5xl px-4 py-8 sm:px-8 sm:py-10">
        <div className="grid items-center gap-8 lg:grid-cols-[1fr_auto]">
          <div className="text-center lg:text-start">
            <p className="font-mono text-[10px] tracking-[0.35em] text-[#00aaff] sm:text-xs">{t.home.tagline}</p>

            <h1 className="mt-3 text-4xl font-black text-[#00ff88] sm:text-5xl">{t.brand}</h1>
            <p className="mt-2 text-lg font-bold text-white sm:text-xl">{t.home.hero}</p>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-gray-400 sm:text-base lg:mx-0 mx-auto">
              {t.home.subtitle}
            </p>

            <div className="mt-7 flex flex-wrap justify-center gap-3 lg:justify-start">
              <Link
                href="/scan"
                onClick={() => sound.select()}
                className="cyber-btn rounded-lg bg-[#00ff88] px-6 py-2.5 font-mono text-sm font-bold text-black"
              >
                {t.home.startScan}
              </Link>
              <Link
                href="/tools"
                onClick={() => sound.select()}
                className="rounded-lg border border-[#00aaff]/40 px-6 py-2.5 font-mono text-sm text-[#00aaff] hover:bg-[#00aaff]/10"
              >
                {t.home.viewTools}
              </Link>
              <Link
                href="/dashboard"
                onClick={() => sound.select()}
                className="rounded-lg border border-[#00ff88]/25 px-5 py-2.5 font-mono text-sm text-[#00ff88]/80"
              >
                {t.home.enterDashboard}
              </Link>
            </div>

            <div className="mt-5 flex flex-wrap justify-center gap-4 font-mono text-[10px] text-gray-600 lg:justify-start">
              <span className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#00ff88]" />
                {t.home.systemOnline}
              </span>
              <span>{t.home.modulesCount}</span>
            </div>
          </div>

          <div className="flex justify-center lg:justify-end">
            <CommanderProfile size="lg" />
          </div>
        </div>
      </HudFrame>
    </section>
  );
}
