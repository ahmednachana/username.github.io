"use client";

import { useState } from "react";
import axios from "axios";
import GlassCard from "@/components/GlassCard";
import ToolLayout from "@/components/tools/ToolLayout";
import { SecurityResultPanel } from "@/components/tools/SecurityResultPanel";
import TerminalScanner from "@/components/TerminalScanner";
import { useTranslation } from "@/hooks/useTranslation";
import type { EmailHeaderResult } from "@/lib/security/emailHeaderAnalyzer";

export default function EmailAnalyzerPage() {
  const { t, locale } = useTranslation();
  const [headers, setHeaders] = useState("");
  const [loading, setLoading] = useState(false);
  const [showT, setShowT] = useState(false);
  const [result, setResult] = useState<EmailHeaderResult | null>(null);

  const analyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!headers.trim()) return;
    setLoading(true);
    setShowT(true);
    setResult(null);
    try {
      const { data } = await axios.post<{ success: boolean; data?: EmailHeaderResult }>(
        "/api/analyze-email",
        { headers, locale }
      );
      if (data.success && data.data) setResult(data.data);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ToolLayout title={t.tools.email} subtitle={t.tools.emailDesc}>
      <GlassCard>
        <form onSubmit={analyze}>
          <textarea
            value={headers}
            onChange={(e) => setHeaders(e.target.value)}
            placeholder={t.tools.emailPlaceholder}
            rows={10}
            className="w-full rounded border border-[#00aaff]/30 bg-black/60 px-4 py-3 font-mono text-xs text-white"
          />
          <button
            type="submit"
            disabled={loading}
            className="mt-4 rounded bg-[#00aaff] px-6 py-2 font-mono font-bold text-black disabled:opacity-40"
          >
            {loading ? t.tools.analyzing : t.tools.analyze}
          </button>
        </form>
      </GlassCard>
      {showT && <TerminalScanner active={loading} steps={t.tools.emailSteps} />}
      {result && (
        <SecurityResultPanel
          score={result.score}
          status={result.status}
          explanation={result.aiExplanation}
          recommendation={result.recommendation}
        >
          <div className="grid gap-3 sm:grid-cols-3">
            {(["spf", "dkim", "dmarc"] as const).map((k) => (
              <GlassCard key={k} glow={result[k].pass ? "green" : "red"} className="!p-3">
                <p className="font-mono text-xs uppercase text-gray-500">{k}</p>
                <p className={result[k].pass ? "text-[#00ff88]" : "text-[#ff0044]"}>{result[k].result}</p>
              </GlassCard>
            ))}
          </div>
          {result.indicators.length > 0 && (
            <ul className="mt-2 space-y-1 text-sm text-[#ff0044]">
              {result.indicators.map((ind) => (
                <li key={ind}>⚠ {ind}</li>
              ))}
            </ul>
          )}
        </SecurityResultPanel>
      )}
    </ToolLayout>
  );
}
