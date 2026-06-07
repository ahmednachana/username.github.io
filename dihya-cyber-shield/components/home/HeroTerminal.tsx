"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useTranslation } from "@/hooks/useTranslation";

const QUICK_LINKS = [
  { href: "/scan/url", icon: "🔗", key: "terminalScan" as const },
  { href: "/recovery", icon: "🔓", key: "terminalRecovery" as const },
  { href: "/cyber-map", icon: "🌍", key: "terminalMap" as const },
  { href: "/tools/social", icon: "👤", key: "terminalSocial" as const },
] as const;

export default function HeroTerminal() {
  const { t } = useTranslation();
  const lines = t.boot.steps;
  const threats = t.home.terminalThreats;
  const [visible, setVisible] = useState(0);
  const [threatIdx, setThreatIdx] = useState(0);
  const [vitals, setVitals] = useState({ shield: 94, engine: 88, network: 91 });

  useEffect(() => {
    if (visible >= lines.length) {
      const reset = setTimeout(() => setVisible(0), 4000);
      return () => clearTimeout(reset);
    }
    const iv = setInterval(() => setVisible((v) => v + 1), 900);
    return () => clearInterval(iv);
  }, [visible, lines.length]);

  useEffect(() => {
    const iv = setInterval(() => setThreatIdx((i) => (i + 1) % threats.length), 3200);
    return () => clearInterval(iv);
  }, [threats.length]);

  useEffect(() => {
    const iv = setInterval(() => {
      setVitals({
        shield: 90 + Math.floor(Math.random() * 10),
        engine: 82 + Math.floor(Math.random() * 15),
        network: 85 + Math.floor(Math.random() * 12),
      });
    }, 2200);
    return () => clearInterval(iv);
  }, []);

  const threat = threats[threatIdx];
  const threatColor =
    threat.level === "danger" ? "text-danger" : threat.level === "warning" ? "text-warning" : "text-safe";

  return (
    <div className="hero-terminal hidden xl:flex xl:flex-col" aria-label="AY System Terminal">
      <div className="hero-terminal-header">
        <span className="hero-terminal-dot bg-danger" />
        <span className="hero-terminal-dot bg-warning" />
        <span className="hero-terminal-dot bg-safe" />
        <span className="ms-auto font-mono text-[9px] text-muted">AY-SHELL v2.0</span>
      </div>

      <div className="hero-terminal-body font-mono text-[11px] leading-relaxed">
        {lines.slice(0, visible).map((line, i) => (
          <p key={i} className="terminal-line text-safe/90">
            <span className="text-accent/50">[{String(i + 1).padStart(2, "0")}]</span> {line}
          </p>
        ))}
        <p className="text-accent">
          <span className="terminal-cursor" />
        </p>

        <div className="hero-terminal-divider" />

        <div className="hero-terminal-intel">
          <p className="hero-terminal-label">{t.home.terminalPulse}</p>
          <div className={`hero-terminal-threat ${threatColor}`} key={threatIdx}>
            <span className="hero-terminal-threat-dot" data-level={threat.level} />
            <span className="line-clamp-2">{threat.text}</span>
          </div>

          <p className="hero-terminal-label mt-3">{t.home.terminalQuickLaunch}</p>
          <div className="hero-terminal-quick grid grid-cols-2 gap-1.5">
            {QUICK_LINKS.map((q) => (
              <Link key={q.href} href={q.href} className="hero-terminal-quick-btn">
                <span aria-hidden>{q.icon}</span>
                <span>{t.home[q.key]}</span>
              </Link>
            ))}
          </div>

          <p className="hero-terminal-label mt-3">{t.home.terminalVitals}</p>
          <div className="space-y-2">
            {(
              [
                { key: "terminalShield", val: vitals.shield, color: "from-safe to-accent" },
                { key: "terminalEngine", val: vitals.engine, color: "from-accent to-safe" },
                { key: "terminalNetwork", val: vitals.network, color: "from-accent to-[#6C3BFF]" },
              ] as const
            ).map((v) => (
              <div key={v.key}>
                <div className="flex justify-between text-[9px] text-muted">
                  <span>{t.home[v.key]}</span>
                  <span className="text-safe">{v.val}%</span>
                </div>
                <div className="hero-terminal-bar">
                  <div
                    className={`hero-terminal-bar-fill bg-gradient-to-r ${v.color}`}
                    style={{ width: `${v.val}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-3 flex items-center justify-between rounded-lg border border-safe/20 bg-safe/5 px-2 py-1.5">
            <span className="text-[9px] text-muted">{t.home.terminalThreatLevel}</span>
            <span className="text-[10px] font-bold text-safe">{t.home.terminalThreatLow}</span>
          </div>
        </div>
      </div>

      <div className="hero-terminal-footer font-mono text-[9px] text-accent/50">
        0101010101 · AY · SECURE · {new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
      </div>
    </div>
  );
}
