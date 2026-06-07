"use client";

import { useState } from "react";
import axios from "axios";
import GlassCard from "@/components/GlassCard";
import ToolLayout from "@/components/tools/ToolLayout";
import { SecurityResultPanel } from "@/components/tools/SecurityResultPanel";
import TerminalScanner from "@/components/TerminalScanner";
import { useTranslation } from "@/hooks/useTranslation";
import type { SafeDownloadResult } from "@/lib/safeDownload/analyzer";

export default function SafeDownloadPage() {
  const { t, locale } = useTranslation();
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [showT, setShowT] = useState(false);
  const [result, setResult] = useState<SafeDownloadResult | null>(null);

  const scan = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim()) return;
    setLoading(true);
    setShowT(true);
    setResult(null);
    try {
      const { data } = await axios.post<{ success: boolean; data?: SafeDownloadResult }>(
        "/api/safe-download",
        { url: url.trim(), locale }
      );
      if (data.success && data.data) setResult(data.data);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ToolLayout title={t.tools.download} subtitle={t.tools.downloadDesc}>
      <GlassCard glow="blue">
        <form onSubmit={scan} className="flex flex-col gap-3 sm:flex-row">
          <input
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder={t.tools.downloadPlaceholder}
            className="min-w-0 flex-1 rounded-2xl border border-accent/30 bg-black/40 px-4 py-3 font-mono text-sm"
          />
          <button type="submit" disabled={loading} className="cyber-btn rounded-2xl bg-accent px-6 py-3 font-mono text-sm font-bold text-white disabled:opacity-40">
            {loading ? t.tools.analyzing : t.tools.analyze}
          </button>
        </form>
      </GlassCard>
      {showT && <TerminalScanner active={loading} steps={t.tools.downloadSteps} />}
      {result && (
        <SecurityResultPanel score={result.score} status={result.status} explanation={result.aiExplanation} recommendation={result.recommendation}>
          <div className="grid gap-3 sm:grid-cols-2">
            <GlassCard className="!p-3">
              <p className="text-xs text-muted">{t.tools.downloadFile}</p>
              <p className="font-mono text-sm text-safe">{result.filename ?? "—"}</p>
            </GlassCard>
            <GlassCard className="!p-3">
              <p className="text-xs text-muted">{t.tools.reputation}</p>
              <p className="font-mono text-sm text-accent">{result.reputation}/100</p>
            </GlassCard>
          </div>
          <GlassCard className="mt-4 !p-4">
            <p className="font-mono text-xs text-accent">{t.tools.downloadChecks}</p>
            <ul className="mt-3 space-y-2">
              {result.checks.map((c, i) => (
                <li key={i} className="flex items-start gap-2 text-sm">
                  <span className={c.passed ? "text-safe" : "text-danger"}>{c.passed ? "✓" : "✗"}</span>
                  <span className="text-muted">{c.label} — <span className="font-mono text-xs">{c.detail}</span></span>
                </li>
              ))}
            </ul>
          </GlassCard>
        </SecurityResultPanel>
      )}
    </ToolLayout>
  );
}
