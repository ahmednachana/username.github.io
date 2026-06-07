"use client";

import { useState } from "react";
import GlassCard from "@/components/GlassCard";
import PageTransition from "@/components/PageTransition";
import { useHistory } from "@/hooks/useHistory";
import { useTranslation } from "@/hooks/useTranslation";

const statusColors: Record<string, string> = {
  SAFE: "text-[#00ff88] border-[#00ff88]/40",
  SUSPICIOUS: "text-[#00aaff] border-[#00aaff]/40",
  DANGEROUS: "text-[#ff0044] border-[#ff0044]/40",
};

export default function HistoryPage() {
  const { t } = useTranslation();
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [typeFilter, setTypeFilter] = useState("ALL");
  const { scans, loading, error } = useHistory(statusFilter, typeFilter);

  return (
    <PageTransition>
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-safe">{t.history.title}</h1>
            <p className="mt-1 text-muted">{t.history.subtitle}</p>
          </div>
          <a
            href="/api/export"
            className="rounded-xl border border-[var(--safe)]/40 px-4 py-2 font-mono text-xs text-safe hover:bg-[var(--safe)]/10"
          >
            {t.export.allScans} (JSON)
          </a>
        </div>

        <GlassCard className="mb-6">
          <div className="flex flex-wrap gap-4">
            <div>
              <label className="mb-1 block font-mono text-xs text-gray-500">{t.history.filterStatus}</label>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="rounded-lg border border-[#00ff88]/30 bg-black/50 px-3 py-2 font-mono text-sm text-white"
              >
                <option value="ALL">{t.history.all}</option>
                <option value="SAFE">{t.status.SAFE}</option>
                <option value="SUSPICIOUS">{t.status.SUSPICIOUS}</option>
                <option value="DANGEROUS">{t.status.DANGEROUS}</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block font-mono text-xs text-gray-500">{t.history.filterType}</label>
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="rounded-lg border border-[#00aaff]/30 bg-black/50 px-3 py-2 font-mono text-sm text-white"
              >
                <option value="ALL">{t.history.all}</option>
                <option value="url">URL</option>
                <option value="file">File</option>
                <option value="wifi">WiFi</option>
                <option value="sandbox">Sandbox</option>
                <option value="qr">QR</option>
                <option value="email">Email</option>
                <option value="scam">Scam</option>
                <option value="domain">Domain</option>
                <option value="browser">Browser</option>
              </select>
            </div>
          </div>
        </GlassCard>

        {error && <div className="mb-4 rounded-lg border border-[#ff0044]/50 p-4 text-[#ff0044]">{t.errors.historyFailed}</div>}

        {loading ? (
          <GlassCard className="text-center font-mono text-gray-500">{t.history.loading}</GlassCard>
        ) : scans.length === 0 ? (
          <GlassCard className="text-center font-mono text-gray-500">{t.history.empty}</GlassCard>
        ) : (
          <div className="space-y-3">
            {scans.map((scan) => (
              <GlassCard key={scan.id} glow="none" className="!p-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="rounded bg-white/5 px-2 py-0.5 font-mono text-xs uppercase text-gray-400">
                        {scan.type}
                      </span>
                      <span
                        className={`rounded border px-2 py-0.5 font-mono text-xs font-bold ${statusColors[scan.resultStatus] ?? ""}`}
                      >
                        {scan.resultStatus}
                      </span>
                    </div>
                    <p className="mt-2 truncate font-mono text-sm text-white">{scan.inputValue}</p>
                    {scan.aiExplanation && (
                      <p className="mt-1 line-clamp-2 text-xs text-gray-500">{scan.aiExplanation}</p>
                    )}
                  </div>
                  <div className="text-right font-mono text-xs text-gray-500">
                    <p>
                      {t.history.score}: {scan.score}/100
                    </p>
                    <p className="mt-1">{new Date(scan.createdAt).toLocaleString()}</p>
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>
        )}
      </div>
    </PageTransition>
  );
}
