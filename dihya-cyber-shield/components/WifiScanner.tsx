"use client";

import { useState } from "react";
import axios from "axios";
import GlassCard from "@/components/GlassCard";
import TerminalScanner from "@/components/TerminalScanner";
import ScanResultCard, { type ScanResult } from "@/components/ScanResultCard";
import { useTranslation } from "@/hooks/useTranslation";
import { useSound } from "@/hooks/useSound";

const SEC = ["OPEN", "WEP", "WPA", "WPA2", "WPA2-PSK", "WPA3", "WPA3-SAE", "UNKNOWN"] as const;

export default function WifiScanner() {
  const { t, locale } = useTranslation();
  const sound = useSound();
  const [ssid, setSsid] = useState("");
  const [sec, setSec] = useState("WPA2");
  const [gw, setGw] = useState("");
  const [loading, setLoading] = useState(false);
  const [showT, setShowT] = useState(false);
  const [done, setDone] = useState(false);
  const [result, setResult] = useState<ScanResult | null>(null);
  const [err, setErr] = useState<string | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!ssid.trim()) return;
    setLoading(true);
    setErr(null);
    setResult(null);
    setShowT(true);
    setDone(false);
    try {
      const { data } = await axios.post<{ success: boolean; data?: ScanResult; error?: string }>(
        "/api/scan-wifi",
        { ssid, securityType: sec, gateway: gw || undefined, locale }
      );
      if (!data.success || !data.data) throw new Error(data.error);
      setResult(data.data);
      sound.complete(data.data.status);
    } catch {
      setErr(t.errors.scanFailed);
      setShowT(false);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-center text-3xl font-bold text-[#00aaff]">{t.wifi.title}</h1>
      <p className="mt-2 text-center text-gray-500">{t.wifi.subtitle}</p>
      <GlassCard className="mt-6">
        <form onSubmit={submit} className="space-y-4">
          <input
            value={ssid}
            onChange={(e) => setSsid(e.target.value)}
            placeholder={t.wifi.ssidPlaceholder}
            className="w-full rounded border border-[#00aaff]/30 bg-black/60 px-4 py-3 font-mono text-white"
          />
          <select
            value={sec}
            onChange={(e) => setSec(e.target.value)}
            className="w-full rounded border border-[#00aaff]/30 bg-black/60 px-4 py-3 font-mono text-white"
          >
            {SEC.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          <input
            value={gw}
            onChange={(e) => setGw(e.target.value)}
            placeholder={t.wifi.gatewayPlaceholder}
            className="w-full rounded border border-[#00aaff]/30 bg-black/60 px-4 py-3 font-mono text-white"
          />
          <button
            type="submit"
            disabled={loading || !ssid}
            className="w-full rounded bg-[#00aaff] py-3 font-mono font-bold text-black disabled:opacity-40"
          >
            {loading ? t.wifi.scanning : t.wifi.scanBtn}
          </button>
        </form>
      </GlassCard>
      {(showT || loading) && (
        <div className="mt-6">
          <TerminalScanner
            active={loading || !done}
            steps={t.wifi.terminalSteps}
            onComplete={() => setDone(true)}
          />
        </div>
      )}
      {err && <p className="mt-4 text-[#ff0044]">{err}</p>}
      {result && done && <ScanResultCard result={result} />}
    </div>
  );
}
