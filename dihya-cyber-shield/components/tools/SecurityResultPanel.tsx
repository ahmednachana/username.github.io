"use client";

import type { ThreatStatus } from "@/lib/threatScorer";
import { useTranslation } from "@/hooks/useTranslation";

const colors: Record<ThreatStatus, string> = {
  SAFE: "text-[#00ff88] border-[#00ff88]/40 bg-[#00ff88]/10",
  SUSPICIOUS: "text-[#00aaff] border-[#00aaff]/40 bg-[#00aaff]/10",
  DANGEROUS: "text-[#ff0044] border-[#ff0044]/40 bg-[#ff0044]/10",
};

export default function ThreatBadge({ status }: { status: ThreatStatus }) {
  const { t } = useTranslation();
  return (
    <span className={`rounded border px-3 py-1 font-mono text-sm font-bold ${colors[status]}`}>
      {t.status[status]}
    </span>
  );
}

export function SecurityResultPanel({
  score,
  status,
  explanation,
  recommendation,
  children,
}: {
  score: number;
  status: ThreatStatus;
  explanation: string;
  recommendation?: string;
  children?: React.ReactNode;
}) {
  const { t } = useTranslation();
  return (
    <div className="mt-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-white/10 bg-black/40 p-4">
        <ThreatBadge status={status} />
        <div className="text-end">
          <p className="text-xs text-gray-500">{t.result.riskScore}</p>
          <p className="text-3xl font-bold text-white">{score}/100</p>
        </div>
      </div>
      {children}
      <div className="rounded-lg border border-[#00aaff]/20 bg-black/40 p-4">
        <p className="text-xs text-[#00aaff]">{t.result.aiAnalysis}</p>
        <p className="mt-1 text-sm text-gray-300">{explanation}</p>
      </div>
      {recommendation && (
        <div className="rounded-lg border border-[#00ff88]/20 bg-[#00ff88]/5 p-4">
          <p className="text-xs text-[#00ff88]">{t.result.recommendation}</p>
          <p className="mt-1 text-sm text-gray-400">{recommendation}</p>
        </div>
      )}
    </div>
  );
}
