"use client";

import { useState } from "react";
import { useUrlScan } from "@/hooks/useScan";
import { useTranslation } from "@/hooks/useTranslation";
import { useThreatAlert, notifyScanResult } from "@/components/ThreatAlertProvider";
import ScanResultCard from "@/components/ScanResultCard";
import HudFrame from "@/components/HudFrame";
import TerminalScanner from "@/components/TerminalScanner";

export default function QuickScan() {
  const { t, locale } = useTranslation();
  const { pushAlert } = useThreatAlert();
  const { scan, loading, error, result } = useUrlScan();
  const [url, setUrl] = useState("");
  const [showTerminal, setShowTerminal] = useState(false);

  const handleScan = async () => {
    if (!url.trim()) return;
    setShowTerminal(true);
    try {
      const res = await scan(url.trim(), locale);
      notifyScanResult(pushAlert, res.status, url.trim(), {
        danger: t.alerts.dangerTitle,
        warning: t.alerts.warningTitle,
        dangerMsg: t.alerts.dangerMsg,
        warningMsg: t.alerts.warningMsg,
      });
    } catch {
      /* error shown below */
    } finally {
      setShowTerminal(false);
    }
  };

  return (
    <HudFrame className="quick-scan-panel overflow-hidden rounded-3xl">
      <div className="absolute inset-0 bg-gradient-to-br from-accent/[0.08] via-transparent to-safe/[0.04]" aria-hidden />
      <div className="relative p-6 sm:p-8">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-accent/30 bg-accent/10 font-mono text-sm font-bold text-accent">
            AY
          </span>
          <div>
            <p className="font-mono text-[10px] tracking-[0.35em] text-accent">{t.home.quickScan}</p>
            <h2 className="text-lg font-bold text-safe sm:text-xl">{t.home.startScan}</h2>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <span className="pointer-events-none absolute start-4 top-1/2 -translate-y-1/2 font-mono text-xs text-muted">URL</span>
            <input
              type="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://example.com"
              className="w-full rounded-2xl border border-accent/25 bg-[var(--background)]/80 py-3.5 ps-14 pe-4 font-mono text-sm text-[var(--foreground)] backdrop-blur-sm transition focus:border-accent/50"
              onKeyDown={(e) => e.key === "Enter" && handleScan()}
            />
          </div>
          <button
            type="button"
            onClick={handleScan}
            disabled={loading || !url.trim()}
            className="hero-cta hero-cta-primary shrink-0 disabled:opacity-40 disabled:shadow-none"
          >
            {loading ? t.scanner.scanning : t.home.startScan}
          </button>
        </div>

        {error && <p className="mt-3 text-sm text-danger">{t.errors.scanFailed}</p>}
        {showTerminal && (
          <div className="mt-5 rounded-2xl border border-safe/20 bg-black/40 p-4">
            <TerminalScanner active={loading} onComplete={() => setShowTerminal(false)} />
          </div>
        )}
        {result && !loading && (
          <div className="mt-5">
            <ScanResultCard result={result} url={url.trim()} />
          </div>
        )}
      </div>
    </HudFrame>
  );
}
