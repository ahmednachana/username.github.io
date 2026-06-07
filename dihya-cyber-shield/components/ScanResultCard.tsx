"use client";

import GlassCard from "./GlassCard";
import OpenInAYBrowser from "@/components/browser/OpenInAYBrowser";
import ExportButtons from "@/components/ExportButtons";
import { useTranslation } from "@/hooks/useTranslation";

export interface ScanResult {
  score: number;
  status: "SAFE" | "SUSPICIOUS" | "DANGEROUS";
  maliciousCount: number;
  suspiciousCount?: number;
  harmlessCount: number;
  aiExplanation: string;
  recommendation?: string;
  mock?: boolean;
}

const colors = {
  SAFE: { c: "var(--safe)", g: "green" as const },
  SUSPICIOUS: { c: "var(--warning)", g: "blue" as const },
  DANGEROUS: { c: "var(--danger)", g: "red" as const },
};

export default function ScanResultCard({ result, url }: { result: ScanResult; url?: string }) {
  const { t } = useTranslation();
  const cfg = colors[result.status];

  return (
    <GlassCard glow={cfg.g} className="mt-6">
      <div className="flex justify-between gap-4">
        <div>
          <p className="text-xs text-muted">{t.result.threatStatus}</p>
          <p className="text-3xl font-bold stat-glow" style={{ color: cfg.c }}>
            {t.status[result.status]}
          </p>
        </div>
        <div className="text-end">
          <p className="text-xs text-muted">{t.result.riskScore}</p>
          <p className="text-4xl font-bold stat-glow" style={{ color: cfg.c }}>{result.score}</p>
        </div>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-3 border-t border-dim pt-4 text-center">
        <div>
          <p className="text-xs text-muted">{t.result.malicious}</p>
          <p className="text-xl text-danger">{result.maliciousCount}</p>
        </div>
        <div>
          <p className="text-xs text-muted">{t.result.suspicious}</p>
          <p className="text-xl text-warning">{result.suspiciousCount ?? 0}</p>
        </div>
        <div>
          <p className="text-xs text-muted">{t.result.harmless}</p>
          <p className="text-xl text-safe">{result.harmlessCount}</p>
        </div>
      </div>
      <div className="mt-4 rounded-2xl border border-[var(--accent)]/20 bg-black/40 p-3">
        <p className="text-xs text-accent">{t.result.aiAnalysis}</p>
        <p className="mt-1 text-sm text-muted">{result.aiExplanation}</p>
      </div>
      {result.recommendation && (
        <div className="mt-3 rounded-2xl border border-[var(--safe)]/20 bg-[var(--safe)]/5 p-3">
          <p className="text-xs text-safe">{t.result.recommendation}</p>
          <p className="mt-1 text-sm text-muted">{result.recommendation}</p>
        </div>
      )}
      <div className="mt-4 flex flex-wrap gap-3">
        {url && <OpenInAYBrowser url={url} />}
        <ExportButtons data={{ ...result, url, exportedFrom: "AY Cyber Shield" }} filename={`ay-scan-${Date.now()}.json`} />
      </div>
      {result.mock && <p className="mt-2 text-xs text-warning">{t.result.demoMode}</p>}
    </GlassCard>
  );
}
