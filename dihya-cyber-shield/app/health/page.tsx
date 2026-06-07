"use client";

import { useCallback, useEffect, useState } from "react";
import GlassCard from "@/components/GlassCard";
import PageTransition from "@/components/PageTransition";
import { useTranslation } from "@/hooks/useTranslation";

interface ServiceHealth {
  name: string;
  status: string;
  latencyMs: number;
}

export default function HealthPage() {
  const { t } = useTranslation();
  const [services, setServices] = useState<ServiceHealth[]>([]);
  const [overall, setOverall] = useState("loading");

  const load = useCallback(() => {
    fetch("/api/health")
      .then((r) => r.json())
      .then((d) => {
        setOverall(d.status);
        setServices(d.services ?? []);
      });
  }, []);

  useEffect(() => { load(); }, [load]);

  return (
    <PageTransition>
      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-safe">{t.health.title}</h1>
            <p className="mt-1 text-muted">{t.health.subtitle}</p>
          </div>
          <button type="button" onClick={load} className="rounded-xl border border-[var(--safe)]/40 px-4 py-2 font-mono text-xs text-safe">
            {t.health.refresh}
          </button>
        </div>

        <GlassCard className="mt-8">
          <p className="font-mono text-sm">
            {t.health.status}:{" "}
            <span className={overall === "healthy" ? "text-safe" : "text-warning"}>{overall}</span>
          </p>
          <ul className="mt-6 space-y-3">
            {services.map((s) => (
              <li key={s.name} className="flex items-center justify-between rounded-xl border border-dim bg-black/20 px-4 py-3">
                <span className="font-mono text-sm capitalize text-[var(--foreground)]">{s.name}</span>
                <div className="text-end">
                  <span className={`font-mono text-xs ${s.status === "up" || s.status === "configured" || s.status === "enforced" ? "text-safe" : "text-warning"}`}>
                    {s.status}
                  </span>
                  {s.latencyMs > 0 && (
                    <p className="font-mono text-[10px] text-muted">{t.health.latency}: {s.latencyMs}ms</p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </GlassCard>
      </div>
    </PageTransition>
  );
}
