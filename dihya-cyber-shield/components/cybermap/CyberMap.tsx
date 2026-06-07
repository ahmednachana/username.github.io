"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import GlassCard from "@/components/GlassCard";
import PageTransition from "@/components/PageTransition";
import { useTranslation } from "@/hooks/useTranslation";
import {
  CATEGORY_COLORS,
  projectLatLng,
  tr,
  type CyberMapEvent,
  type ThreatCategory,
} from "@/lib/cybermap/feed";

const MAP_W = 800;
const MAP_H = 400;

export default function CyberMap() {
  const { t, locale } = useTranslation();
  const [events, setEvents] = useState<CyberMapEvent[]>([]);
  const [selected, setSelected] = useState<CyberMapEvent | null>(null);
  const [updatedAt, setUpdatedAt] = useState("");
  const [filter, setFilter] = useState<ThreatCategory | "all">("all");

  useEffect(() => {
    const load = () => {
      axios.get<{ success: boolean; data?: { events: CyberMapEvent[]; updatedAt: string } }>("/api/cyber-map")
        .then(({ data }) => {
          if (data.success && data.data) {
            setEvents(data.data.events);
            setUpdatedAt(data.data.updatedAt);
          }
        })
        .catch(() => {});
    };
    load();
    const iv = setInterval(load, 60000);
    return () => clearInterval(iv);
  }, []);

  const filtered = filter === "all" ? events : events.filter((e) => e.category === filter);

  return (
    <PageTransition>
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <header className="mb-8 text-center">
          <span className="inline-block rounded-full border border-accent/40 bg-accent/10 px-4 py-1 font-mono text-[10px] tracking-widest text-accent">
            🌍 {t.cyberMap.badge}
          </span>
          <h1 className="mt-4 text-3xl font-black brand-gradient">{t.cyberMap.title}</h1>
          <p className="mx-auto mt-2 max-w-2xl text-sm text-muted">{t.cyberMap.subtitle}</p>
          {updatedAt && (
            <p className="mt-2 font-mono text-[10px] text-accent/60">
              {t.cyberMap.live} · {new Date(updatedAt).toLocaleTimeString()}
            </p>
          )}
        </header>

        <div className="mb-4 flex flex-wrap justify-center gap-2">
          {(["all", "phishing", "financial_fraud", "malware", "ransomware", "scam", "news"] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`rounded-full px-3 py-1 font-mono text-[10px] transition ${filter === cat ? "bg-accent/20 text-accent ring-1 ring-accent/40" : "text-muted hover:text-accent"}`}
            >
              {cat === "all" ? t.cyberMap.all : t.cyberMap.categories[cat]}
            </button>
          ))}
        </div>

        <GlassCard className="overflow-hidden !p-0">
          <svg viewBox={`0 0 ${MAP_W} ${MAP_H}`} className="w-full bg-[#0a1628]" role="img" aria-label={t.cyberMap.title}>
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(43,126,254,0.08)" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width={MAP_W} height={MAP_H} fill="url(#grid)" />
            <ellipse cx={MAP_W / 2} cy={MAP_H / 2} rx={MAP_W / 2 - 20} ry={MAP_H / 2 - 20} fill="none" stroke="rgba(43,126,254,0.15)" strokeWidth="1" />
            <line x1={0} y1={MAP_H / 2} x2={MAP_W} y2={MAP_H / 2} stroke="rgba(43,126,254,0.1)" />
            {filtered.map((ev) => {
              const { x, y } = projectLatLng(ev.lat, ev.lng, MAP_W, MAP_H);
              const color = CATEGORY_COLORS[ev.category];
              const r = ev.severity === "critical" ? 10 : ev.severity === "high" ? 8 : 6;
              return (
                <g key={ev.id} className="cursor-pointer" onClick={() => setSelected(ev)}>
                  <circle cx={x} cy={y} r={r + 6} fill={color} opacity="0.2" className="animate-pulse" />
                  <circle cx={x} cy={y} r={r} fill={color} stroke="#fff" strokeWidth="1" opacity="0.9" />
                </g>
              );
            })}
          </svg>
        </GlassCard>

        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((ev) => (
            <button
              key={ev.id}
              type="button"
              onClick={() => setSelected(ev)}
              className={`rounded-2xl border p-4 text-start transition hover:border-accent/30 ${selected?.id === ev.id ? "border-accent bg-accent/5" : "border-dim bg-surface/50"}`}
            >
              <span className="font-mono text-[9px] uppercase tracking-wider" style={{ color: CATEGORY_COLORS[ev.category] }}>
                {t.cyberMap.categories[ev.category]}
              </span>
              <h3 className="mt-1 font-mono text-sm font-bold">{tr(ev.title, locale)}</h3>
              <p className="mt-1 line-clamp-2 text-xs text-muted">{tr(ev.description, locale)}</p>
              <p className="mt-2 font-mono text-[9px] text-accent/50">{ev.region}</p>
            </button>
          ))}
        </div>

        {selected && (
          <GlassCard glow="blue" className="mt-6">
            <h3 className="font-bold text-safe">{tr(selected.title, locale)}</h3>
            <p className="mt-2 text-sm text-muted">{tr(selected.description, locale)}</p>
            <p className="mt-3 font-mono text-xs text-accent">
              {selected.region} · {t.cyberMap.severity}: {selected.severity}
            </p>
          </GlassCard>
        )}
      </div>
    </PageTransition>
  );
}
