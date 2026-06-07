"use client";

import { useState } from "react";
import axios from "axios";
import GlassCard from "@/components/GlassCard";
import ToolLayout from "@/components/tools/ToolLayout";
import { SecurityResultPanel } from "@/components/tools/SecurityResultPanel";
import TerminalScanner from "@/components/TerminalScanner";
import { useTranslation } from "@/hooks/useTranslation";
import { SocialPlatformArt, SOCIAL_SCAN_PLATFORMS } from "@/components/social/SocialPlatformArt";
import type { SocialScanResult } from "@/lib/social/heuristics";
import type { Locale } from "@/lib/i18n/config";

function tr(text: { en: string; ar: string; rif: string }, locale: Locale) {
  return text[locale] ?? text.en;
}

export default function SocialScannerPage() {
  const { t, locale } = useTranslation();
  const [profileUrl, setProfileUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [showT, setShowT] = useState(false);
  const [result, setResult] = useState<SocialScanResult | null>(null);
  const [err, setErr] = useState<string | null>(null);

  const scan = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!profileUrl.trim()) return;
    setLoading(true);
    setShowT(true);
    setResult(null);
    setErr(null);
    try {
      const { data } = await axios.post<{ success: boolean; data?: SocialScanResult; error?: string }>(
        "/api/social-scan",
        { profileUrl: profileUrl.trim(), locale }
      );
      if (data.success && data.data) setResult(data.data);
      else setErr(data.error ?? t.errors.scanFailed);
    } catch {
      setErr(t.errors.scanFailed);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ToolLayout title={t.tools.social} subtitle={t.tools.socialDesc}>
      <GlassCard glow="blue" className="!p-6">
        <p className="font-mono text-[10px] font-bold tracking-widest text-accent">{t.tools.socialPlatforms}</p>
        <p className="mt-1 text-xs text-muted">{t.tools.socialPlatformsDesc}</p>
        <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {SOCIAL_SCAN_PLATFORMS.map((p) => (
            <div key={p.id} className="platform-card">
              <SocialPlatformArt platform={p.id} size="hero" />
              <p className="font-mono text-xs font-bold text-[var(--foreground)]">{tr(p.label, locale)}</p>
            </div>
          ))}
        </div>
      </GlassCard>

      <GlassCard glow="blue" className="mt-6">
        <form onSubmit={scan} className="flex flex-col gap-3 sm:flex-row">
          <input
            value={profileUrl}
            onChange={(e) => setProfileUrl(e.target.value)}
            placeholder={t.tools.socialPlaceholder}
            className="min-w-0 flex-1 rounded-2xl border border-accent/30 bg-black/40 px-4 py-3 font-mono text-sm"
          />
          <button type="submit" disabled={loading} className="cyber-btn rounded-2xl bg-accent px-6 py-3 font-mono text-sm font-bold text-white disabled:opacity-40">
            {loading ? t.tools.analyzing : t.tools.analyze}
          </button>
        </form>
        <p className="mt-3 text-xs text-muted">{t.tools.socialHint}</p>
      </GlassCard>
      {err && <p className="mt-3 text-sm text-danger">{err}</p>}
      {showT && <TerminalScanner active={loading} steps={t.tools.socialSteps} />}
      {result && (
        <SecurityResultPanel score={result.riskScore} status={result.status} explanation={result.aiExplanation} recommendation={result.recommendation}>
          {result.platform !== "unknown" && (
            <GlassCard className="mb-4 !p-4">
              <div className="flex items-center gap-4">
                <SocialPlatformArt platform={result.platform} size="lg" />
                <div>
                  <p className="text-xs text-muted">{t.tools.socialDetected}</p>
                  <p className="font-mono text-sm font-bold text-safe">@{result.username}</p>
                </div>
              </div>
            </GlassCard>
          )}
          <div className="grid gap-3 sm:grid-cols-3">
            <GlassCard className="!p-3 text-center">
              <p className="text-xs text-muted">{t.tools.socialFake}</p>
              <p className={`text-2xl font-bold ${result.isLikelyFake ? "text-danger" : "text-safe"}`}>
                {result.isLikelyFake ? t.tools.socialYes : t.tools.socialNo}
              </p>
            </GlassCard>
            <GlassCard className="!p-3 text-center">
              <p className="text-xs text-muted">{t.tools.socialPrivacy}</p>
              <p className="text-2xl font-bold text-accent">{result.privacyScore}/100</p>
            </GlassCard>
            <GlassCard className="!p-3 text-center">
              <p className="text-xs text-muted">{t.tools.socialActivity}</p>
              <p className="text-2xl font-bold text-safe">{result.activityScore}/100</p>
            </GlassCard>
          </div>
          {result.flags.length > 0 && (
            <GlassCard className="mt-4 !p-3">
              <p className="text-xs text-muted">{t.tools.flags}</p>
              <p className="mt-1 text-sm text-warning">{result.flags.join(", ")}</p>
            </GlassCard>
          )}
          <GlassCard className="mt-4 !p-4">
            <p className="font-mono text-xs text-accent">{t.tools.socialTips}</p>
            <ul className="mt-2 list-inside list-disc space-y-1 text-sm text-muted">
              {result.tips.map((tip, i) => <li key={i}>{tip}</li>)}
            </ul>
          </GlassCard>
        </SecurityResultPanel>
      )}
    </ToolLayout>
  );
}
