"use client";

import { useEffect, useState } from "react";
import GlassCard from "@/components/GlassCard";
import ToolLayout from "@/components/tools/ToolLayout";
import { SecurityResultPanel } from "@/components/tools/SecurityResultPanel";
import { runBrowserSecurityTest } from "@/lib/security/browserSecurityTest";
import { useTranslation } from "@/hooks/useTranslation";
import type { BrowserSecurityReport } from "@/lib/security/browserSecurityTest";

export default function BrowserTestPage() {
  const { t, locale } = useTranslation();
  const [result, setResult] = useState<BrowserSecurityReport | null>(null);

  useEffect(() => {
    setResult(runBrowserSecurityTest(locale));
  }, [locale]);

  return (
    <ToolLayout title={t.tools.browser} subtitle={t.tools.browserDesc}>
      <GlassCard>
        <p className="text-xs text-gray-500">{t.tools.browserLocal}</p>
        <button
          type="button"
          onClick={() => setResult(runBrowserSecurityTest(locale))}
          className="mt-4 rounded border border-[#00ff88]/40 px-4 py-2 font-mono text-sm text-[#00ff88]"
        >
          {t.tools.rerun}
        </button>
      </GlassCard>
      {result && (
        <SecurityResultPanel
          score={result.score}
          status={result.status}
          explanation={result.aiExplanation}
          recommendation={result.recommendation}
        >
          <div className="space-y-2">
            {result.checks.map((c) => (
              <div
                key={c.name}
                className={`flex justify-between rounded border px-3 py-2 text-sm ${
                  c.safe ? "border-[#00ff88]/20 text-[#00ff88]" : "border-[#ff0044]/20 text-[#ff0044]"
                }`}
              >
                <span>{c.name}</span>
                <span className="font-mono">{c.value}</span>
              </div>
            ))}
          </div>
        </SecurityResultPanel>
      )}
    </ToolLayout>
  );
}
