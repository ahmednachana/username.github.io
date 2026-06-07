"use client";

import { useEffect, useState } from "react";
import { useTranslation } from "@/hooks/useTranslation";
import { AYLogoFull } from "@/components/brand/AYLogo";

/** Cinematic boot / hydration loader — blue shaking AY + binary stream */
export default function LoadingSplash({ showSteps = false, steps = [] as string[] }: { showSteps?: boolean; steps?: string[] }) {
  const { t } = useTranslation();
  const threats = t.home.terminalThreats;
  const [threatIdx, setThreatIdx] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const iv = setInterval(() => setThreatIdx((i) => (i + 1) % threats.length), 2800);
    return () => clearInterval(iv);
  }, [threats.length]);

  useEffect(() => {
    if (!showSteps) return;
    const pct = Math.min(100, Math.round((steps.length / t.boot.steps.length) * 100));
    setProgress(pct);
  }, [showSteps, steps.length, t.boot.steps.length]);

  const threat = threats[threatIdx];

  return (
    <div className="fixed inset-0 z-[9999] flex flex-col items-center justify-center overflow-hidden bg-[#0A0C10] px-6">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(43,126,254,0.12)_0%,transparent_60%)]" />

      <div className="relative text-center">
        <AYLogoFull height={180} className="mb-3" />
        <p className="font-mono text-[10px] uppercase tracking-[0.45em] text-muted cinematic-fade">
          {t.boot.cinematic}
        </p>
        <p className="mt-2 font-mono text-[10px] tracking-widest text-safe/80">{t.brandTagline}</p>
      </div>

      {showSteps && (
        <div className="mt-10 w-full max-w-md overflow-hidden rounded-2xl border border-accent/20 bg-black/40 backdrop-blur-sm">
          <div className="flex items-center gap-2 border-b border-white/5 px-4 py-2">
            <span className="h-2 w-2 rounded-full bg-danger" />
            <span className="h-2 w-2 rounded-full bg-warning" />
            <span className="h-2 w-2 rounded-full bg-safe" />
            <span className="ms-auto font-mono text-[9px] text-muted">AY-SHELL v2.0</span>
          </div>
          <div className="space-y-1 px-4 py-3 font-mono text-sm">
            {steps.map((s, i) => (
              <p key={i} className="text-accent animate-fade-in">
                <span className="text-accent/40">[{String(i + 1).padStart(2, "0")}]</span>{" "}
                <span className="text-safe">{">"}</span> {s}
              </p>
            ))}
            <p className="text-accent"><span className="terminal-cursor" /></p>
          </div>
          <div className="border-t border-white/5 px-4 py-3">
            <p className="font-mono text-[9px] tracking-widest text-accent/60">{t.home.terminalPulse}</p>
            <p className={`mt-1 font-mono text-xs ${threat.level === "danger" ? "text-danger" : threat.level === "warning" ? "text-warning" : "text-safe"}`}>
              ◆ {threat.text}
            </p>
            <div className="mt-3 h-1 overflow-hidden rounded-full bg-white/5">
              <div
                className="h-full bg-gradient-to-r from-accent to-safe transition-all duration-500"
                style={{ width: `${progress || 15}%` }}
              />
            </div>
            <p className="mt-1 text-end font-mono text-[9px] text-muted">{progress}%</p>
          </div>
        </div>
      )}

      {!showSteps && (
        <div className="mt-8 flex items-center gap-3 font-mono text-sm text-accent">
          <span className="font-bold text-accent">AY</span>
          <span className="text-accent/50">|</span>
          <span className="binary-scroll text-accent/70">0101010101</span>
        </div>
      )}

      <div className="absolute bottom-10 left-8 right-8 max-w-md mx-auto w-full">
        <div className="h-0.5 overflow-hidden rounded-full bg-[var(--surface)]">
          <div
            className="loading-bar h-full bg-gradient-to-r from-[var(--accent)] to-[var(--safe)] transition-all duration-500"
            style={{ width: showSteps ? `${Math.max(progress, 20)}%` : "33%" }}
          />
        </div>
      </div>
    </div>
  );
}
