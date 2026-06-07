"use client";

import { useState } from "react";
import axios from "axios";
import GlassCard from "@/components/GlassCard";
import ToolLayout from "@/components/tools/ToolLayout";
import ScanResultCard from "@/components/ScanResultCard";
import TerminalScanner from "@/components/TerminalScanner";
import { decodeQrFromFile, extractUrlFromQr } from "@/lib/security/qrDecoder";
import { useTranslation } from "@/hooks/useTranslation";
import type { ScanResult } from "@/components/ScanResultCard";

export default function QrAnalyzerPage() {
  const { t, locale } = useTranslation();
  const [loading, setLoading] = useState(false);
  const [showT, setShowT] = useState(false);
  const [decoded, setDecoded] = useState<string | null>(null);
  const [result, setResult] = useState<ScanResult | null>(null);
  const [err, setErr] = useState<string | null>(null);

  const onFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setLoading(true);
    setErr(null);
    setResult(null);
    setDecoded(null);
    setShowT(true);
    try {
      const data = await decodeQrFromFile(file);
      if (!data) throw new Error("decode");
      setDecoded(data);
      const url = extractUrlFromQr(data);
      if (!url) throw new Error("nourl");
      const res = await axios.post<{ success: boolean; data?: ScanResult }>("/api/scan-url", {
        url,
        locale,
      });
      if (!res.data.success || !res.data.data) throw new Error("scan");
      setResult(res.data.data);
    } catch {
      setErr(t.tools.qrError);
      setShowT(false);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ToolLayout title={t.tools.qr} subtitle={t.tools.qrDesc}>
      <GlassCard>
        <label className="flex cursor-pointer flex-col items-center rounded-lg border-2 border-dashed border-[#00ff88]/30 p-10 hover:border-[#00ff88]/60">
          <span className="font-mono text-[#00ff88]">{t.tools.qrUpload}</span>
          <span className="mt-2 text-xs text-gray-500">{t.tools.qrHint}</span>
          <input type="file" accept="image/*" className="hidden" onChange={onFile} />
        </label>
      </GlassCard>
      {(showT || loading) && (
        <TerminalScanner active={loading} steps={t.terminal.steps} />
      )}
      {err && <p className="mt-4 text-[#ff0044]">{err}</p>}
      {decoded && (
        <GlassCard className="mt-4">
          <p className="text-xs text-gray-500">{t.tools.qrDecoded}</p>
          <p className="mt-1 break-all font-mono text-sm text-white">{decoded}</p>
        </GlassCard>
      )}
      {result && decoded && (
        <ScanResultCard result={result} url={extractUrlFromQr(decoded) ?? undefined} />
      )}
    </ToolLayout>
  );
}
