"use client";

import { useState } from "react";
import axios from "axios";
import GlassCard from "@/components/GlassCard";
import TerminalScanner from "@/components/TerminalScanner";
import ScanResultCard, { type ScanResult } from "@/components/ScanResultCard";
import { useTranslation } from "@/hooks/useTranslation";

type Data = ScanResult & {
  url: string;
  title: string;
  previewHtml: string;
  previewImage: string | null;
  networkRequests: string[];
  blockedScripts: number;
};

export default function SandboxBrowser() {
  const { t, locale } = useTranslation();
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [showT, setShowT] = useState(false);
  const [done, setDone] = useState(false);
  const [data, setData] = useState<Data | null>(null);
  const [logs, setLogs] = useState<string[]>([]);
  const [err, setErr] = useState<string | null>(null);

  const launch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim()) return;
    setLoading(true);
    setErr(null);
    setData(null);
    setLogs([]);
    setShowT(true);
    setDone(false);
    try {
      const res = await axios.post<{ success: boolean; data?: Data; error?: string }>(
        "/api/sandbox-fetch",
        { url: url.trim(), locale }
      );
      if (!res.data.success || !res.data.data) throw new Error(res.data.error);
      const d = res.data.data;
      d.networkRequests?.forEach((r, i) => setTimeout(() => setLogs((l) => [...l, `> ${r}`]), i * 150));
      setLogs((l) => [...l, `> ${t.sandbox.blocked}: ${d.blockedScripts ?? 0}`, `> ${t.sandbox.analysisComplete}`]);
      setData(d);
    } catch {
      setErr(t.errors.scanFailed);
      setShowT(false);
    } finally {
      setLoading(false);
    }
  };

  const result: ScanResult | null = data
    ? {
        score: data.score,
        status: data.status,
        maliciousCount: data.blockedScripts ?? 0,
        suspiciousCount: 0,
        harmlessCount: 0,
        aiExplanation: data.aiExplanation,
        recommendation: data.recommendation,
      }
    : null;

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="text-center text-3xl font-bold text-[#00ff88]">{t.sandbox.title}</h1>
      <p className="mt-2 text-center text-gray-500">{t.sandbox.subtitle}</p>
      <GlassCard className="mt-6">
        <form onSubmit={launch} className="flex gap-2">
          <input
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder={t.sandbox.urlPlaceholder}
            className="min-w-0 flex-1 rounded border border-[#00aaff]/30 bg-black/60 px-4 py-3 font-mono text-sm text-white"
          />
          <button
            type="submit"
            disabled={loading || !url}
            className="rounded bg-[#00aaff] px-6 py-3 font-mono font-bold text-black disabled:opacity-40"
          >
            {loading ? t.sandbox.launching : t.sandbox.launch}
          </button>
        </form>
        <p className="mt-2 text-xs text-yellow-600/80">{t.sandbox.disclaimer}</p>
      </GlassCard>
      {(showT || loading) && (
        <div className="mt-6">
          <TerminalScanner active={loading || !done} steps={t.sandbox.terminalSteps} onComplete={() => setDone(true)} />
        </div>
      )}
      {err && <p className="mt-4 text-[#ff0044]">{err}</p>}
      {data && done && (
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <GlassCard glow="green" className="overflow-hidden !p-0">
            <div className="border-b border-[#00ff88]/20 px-4 py-2 font-mono text-xs text-gray-500 truncate">
              {data.url}
            </div>
            <iframe title="sandbox" sandbox="" srcDoc={data.previewHtml} className="h-[320px] w-full bg-white" />
            <p className="px-4 py-2 text-xs text-gray-600">{data.title}</p>
          </GlassCard>
          <div>
            <GlassCard className="mb-4 max-h-40 overflow-y-auto">
              <p className="mb-2 text-xs text-[#00aaff]">{t.sandbox.activityLog}</p>
              {logs.map((l, i) => (
                <p key={i} className="font-mono text-xs text-gray-500">
                  {l}
                </p>
              ))}
            </GlassCard>
            {result && <ScanResultCard result={result} />}
          </div>
        </div>
      )}
    </div>
  );
}
