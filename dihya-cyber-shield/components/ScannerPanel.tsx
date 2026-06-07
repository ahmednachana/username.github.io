"use client";

import { useState, useCallback, useEffect } from "react";
import GlassCard from "@/components/GlassCard";
import TerminalScanner from "@/components/TerminalScanner";
import ScanResultCard from "@/components/ScanResultCard";
import { useUrlScan, useFileScan } from "@/hooks/useScan";
import { useTranslation } from "@/hooks/useTranslation";
import { useSound } from "@/hooks/useSound";

async function sha256(file: File) {
  const buf = await file.arrayBuffer();
  const h = await crypto.subtle.digest("SHA-256", buf);
  return Array.from(new Uint8Array(h))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export default function ScannerPanel({ initialTab = "url" }: { initialTab?: "url" | "file" }) {
  const { t, locale } = useTranslation();
  const sound = useSound();
  const [tab, setTab] = useState(initialTab);
  const [url, setUrl] = useState("");
  const [hash, setHash] = useState("");
  const [showT, setShowT] = useState(false);
  const [done, setDone] = useState(false);
  const urlScan = useUrlScan();
  const fileScan = useFileScan();
  const active = tab === "url" ? urlScan : fileScan;

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    sound.scanStart();
    setShowT(true);
    setDone(false);
    try {
      if (tab === "url") await urlScan.scan(url.trim(), locale);
      else await fileScan.scan(hash.trim(), locale);
    } catch {
      setShowT(false);
    }
  };

  const onFile = useCallback(async (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (f) setHash(await sha256(f));
  }, []);

  useEffect(() => {
    if (active.result && done && !active.loading) {
      sound.complete(active.result.status);
    }
  }, [active.result, done, active.loading, sound]);

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-center text-3xl font-bold text-[#00ff88]">{t.scanner.title}</h1>
      <p className="mt-2 text-center text-gray-500">{t.scanner.subtitle}</p>

      <div className="mt-6 flex rounded-lg border border-[#00ff88]/20 p-1">
        {(["url", "file"] as const).map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => setTab(k)}
            className={`flex-1 rounded py-2 font-mono text-sm ${
              tab === k ? "bg-[#00ff88] text-black" : "text-gray-500"
            }`}
          >
            {k === "url" ? t.scanner.tabUrl : t.scanner.tabFile}
          </button>
        ))}
      </div>

      <GlassCard className="mt-4">
        <form onSubmit={onSubmit} className="space-y-4">
          {tab === "url" ? (
            <input
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder={t.scanner.urlPlaceholder}
              className="w-full rounded border border-[#00ff88]/30 bg-black/60 px-4 py-3 font-mono text-white"
              disabled={active.loading}
            />
          ) : (
            <>
              <input type="file" onChange={onFile} className="w-full text-sm text-gray-400" />
              <input
                value={hash}
                onChange={(e) => setHash(e.target.value)}
                placeholder={t.scanner.hashPlaceholder}
                className="w-full rounded border border-[#00aaff]/30 bg-black/60 px-4 py-3 font-mono text-xs text-white"
                disabled={active.loading}
              />
            </>
          )}
          <button
            type="submit"
            disabled={active.loading || (tab === "url" ? !url : !hash)}
            className="w-full rounded bg-[#00ff88] py-3 font-mono font-bold text-black disabled:opacity-40"
          >
            {active.loading ? t.scanner.scanning : tab === "url" ? t.scanner.scanUrl : t.scanner.scanFile}
          </button>
        </form>
      </GlassCard>

      {(showT || active.loading) && (
        <div className="mt-6">
          <TerminalScanner active={active.loading || !done} mode={tab} onComplete={() => setDone(true)} />
        </div>
      )}
      {active.error && <p className="mt-4 text-[#ff0044]">{t.errors.scanFailed}</p>}
      {active.result && !active.loading && done && (
        <ScanResultCard result={active.result} url={tab === "url" ? url.trim() : undefined} />
      )}
    </div>
  );
}
