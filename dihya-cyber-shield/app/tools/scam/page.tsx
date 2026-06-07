"use client";

import { useState } from "react";
import axios from "axios";
import GlassCard from "@/components/GlassCard";
import ToolLayout from "@/components/tools/ToolLayout";
import { SecurityResultPanel } from "@/components/tools/SecurityResultPanel";
import TerminalScanner from "@/components/TerminalScanner";
import { useTranslation } from "@/hooks/useTranslation";
import OpenInAYBrowser from "@/components/browser/OpenInAYBrowser";
import type { ScamAnalysisResult } from "@/lib/security/scamDetector";

export default function ScamDetectorPage() {
  const { t, locale } = useTranslation();
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [showT, setShowT] = useState(false);
  const [result, setResult] = useState<ScamAnalysisResult | null>(null);

  const analyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    setLoading(true);
    setShowT(true);
    setResult(null);
    try {
      const { data } = await axios.post<{ success: boolean; data?: ScamAnalysisResult }>(
        "/api/analyze-scam",
        { text, locale }
      );
      if (data.success && data.data) setResult(data.data);
    } finally {
      setLoading(false);
    }
  };

  const extractedUrl = text.match(/https?:\/\/[^\s<>"']+/i)?.[0];

  return (
    <ToolLayout title={t.tools.scam} subtitle={t.tools.scamDesc}>
      <GlassCard>
        <form onSubmit={analyze}>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder={t.tools.scamPlaceholder}
            rows={8}
            className="w-full rounded border border-[#ff0044]/30 bg-black/60 px-4 py-3 text-sm text-white"
          />
          <button
            type="submit"
            disabled={loading}
            className="mt-4 rounded bg-[#ff0044] px-6 py-2 font-mono font-bold text-white disabled:opacity-40"
          >
            {loading ? t.tools.analyzing : t.tools.analyze}
          </button>
        </form>
      </GlassCard>
      {showT && <TerminalScanner active={loading} steps={t.tools.scamSteps} />}
      {result && (
        <SecurityResultPanel
          score={result.score}
          status={result.status}
          explanation={result.aiExplanation}
          recommendation={result.recommendation}
        >
          {result.indicators.length > 0 && (
            <div className="space-y-2">
              {result.indicators.map((ind, i) => (
                <div key={i} className="rounded border border-[#ff0044]/20 bg-[#ff0044]/5 px-3 py-2 text-sm">
                  <span className="font-mono text-[#ff0044]">{ind.type}</span>
                </div>
              ))}
            </div>
          )}
        </SecurityResultPanel>
      )}
      {result && extractedUrl && (
        <div className="mt-4 flex justify-center">
          <OpenInAYBrowser url={extractedUrl} />
        </div>
      )}
    </ToolLayout>
  );
}
