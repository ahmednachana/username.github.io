"use client";

import { useState } from "react";
import axios from "axios";
import GlassCard from "@/components/GlassCard";
import ToolLayout from "@/components/tools/ToolLayout";
import { SecurityResultPanel } from "@/components/tools/SecurityResultPanel";
import TerminalScanner from "@/components/TerminalScanner";
import { useTranslation } from "@/hooks/useTranslation";
import type { DomainIntelResult } from "@/services/domainIntel";

export default function DomainIntelPage() {
  const { t, locale } = useTranslation();
  const [domain, setDomain] = useState("");
  const [loading, setLoading] = useState(false);
  const [showT, setShowT] = useState(false);
  const [result, setResult] = useState<DomainIntelResult | null>(null);

  const analyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!domain.trim()) return;
    setLoading(true);
    setShowT(true);
    setResult(null);
    try {
      const { data } = await axios.post<{ success: boolean; data?: DomainIntelResult }>(
        "/api/domain-intel",
        { domain: domain.trim(), locale }
      );
      if (data.success && data.data) setResult(data.data);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ToolLayout title={t.tools.domain} subtitle={t.tools.domainDesc}>
      <GlassCard>
        <form onSubmit={analyze} className="flex gap-2">
          <input
            value={domain}
            onChange={(e) => setDomain(e.target.value)}
            placeholder={t.tools.domainPlaceholder}
            className="min-w-0 flex-1 rounded border border-[#00aaff]/30 bg-black/60 px-4 py-3 font-mono text-white"
          />
          <button
            type="submit"
            disabled={loading}
            className="rounded bg-[#00aaff] px-6 py-2 font-mono font-bold text-black disabled:opacity-40"
          >
            {loading ? t.tools.analyzing : t.tools.analyze}
          </button>
        </form>
      </GlassCard>
      {showT && <TerminalScanner active={loading} steps={t.tools.domainSteps} />}
      {result && (
        <SecurityResultPanel
          score={result.score}
          status={result.status}
          explanation={result.aiExplanation}
          recommendation={result.recommendation}
        >
          <div className="grid gap-3 sm:grid-cols-2">
            <GlassCard className="!p-3">
              <p className="text-xs text-gray-500">{t.tools.domainAge}</p>
              <p className="font-mono text-[#00ff88]">{result.age}</p>
            </GlassCard>
            <GlassCard className="!p-3">
              <p className="text-xs text-gray-500">{t.tools.reputation}</p>
              <p className="font-mono text-[#00aaff]">{result.reputation}/100</p>
            </GlassCard>
            <GlassCard className="!p-3">
              <p className="text-xs text-gray-500">SSL</p>
              <p className={result.ssl.valid ? "text-[#00ff88]" : "text-[#ff0044]"}>
                {result.ssl.valid ? "Valid" : "Invalid"}
              </p>
            </GlassCard>
            {result.flags.length > 0 && (
              <GlassCard className="!p-3">
                <p className="text-xs text-gray-500">{t.tools.flags}</p>
                <p className="text-sm text-[#ff0044]">{result.flags.join(", ")}</p>
              </GlassCard>
            )}
          </div>
        </SecurityResultPanel>
      )}
    </ToolLayout>
  );
}
