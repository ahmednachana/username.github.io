"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import axios from "axios";
import { useSearchParams } from "next/navigation";
import { AYLogoInline } from "@/components/brand/AYLogo";
import ExportButtons from "@/components/ExportButtons";
import { useTranslation } from "@/hooks/useTranslation";
import { normalizeBrowserUrl } from "@/lib/browser/proxy";

const HOME = "https://www.google.com";
const PARENT_ORIGIN = typeof window !== "undefined" ? window.location.origin : "";

interface BrowserCheck {
  url: string;
  blacklisted: boolean;
  trustScore: number;
  sslValid: boolean;
  recommendation: string;
}

function proxySrc(url: string, safeMode: boolean) {
  return `/api/browser-proxy?url=${encodeURIComponent(url)}&safe=${safeMode ? "1" : "0"}`;
}

export default function AYBrowser() {
  const { t, locale } = useTranslation();
  const searchParams = useSearchParams();
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const startTime = useRef(Date.now());

  const [safeMode, setSafeMode] = useState(true);
  const [addressInput, setAddressInput] = useState("");
  const [currentUrl, setCurrentUrl] = useState<string | null>(null);
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [loading, setLoading] = useState(false);
  const [pageTitle, setPageTitle] = useState("AY Browser");
  const [check, setCheck] = useState<BrowserCheck | null>(null);
  const [clickedLinks, setClickedLinks] = useState<string[]>([]);
  const [showReport, setShowReport] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const [frameKey, setFrameKey] = useState(0);

  const canBack = historyIndex > 0;
  const canForward = historyIndex >= 0 && historyIndex < history.length - 1;

  const runSecurityCheck = useCallback(async (url: string) => {
    try {
      const res = await axios.post<{ success: boolean; data?: BrowserCheck }>("/api/browser-check", { url, locale });
      if (res.data.success && res.data.data) setCheck(res.data.data);
    } catch {
      setCheck(null);
    }
  }, [locale]);

  const navigate = useCallback((raw: string, pushHistory = true) => {
    setErr(null);
    setLoading(true);
    try {
      const url = normalizeBrowserUrl(raw);
      setCurrentUrl(url);
      setAddressInput(url);
      setFrameKey((k) => k + 1);
      if (pushHistory) {
        setHistoryIndex((idx) => {
          setHistory((prev) => [...prev.slice(0, idx + 1), url]);
          return idx + 1;
        });
      }
      void runSecurityCheck(url);
    } catch {
      setErr(t.ayBrowser.invalidUrl);
      setLoading(false);
    }
  }, [runSecurityCheck, t.ayBrowser.invalidUrl]);

  useEffect(() => {
    const q = searchParams?.get("url");
    if (q) navigate(q);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const handler = (ev: MessageEvent) => {
      if (ev.origin !== PARENT_ORIGIN) return;
      const data = ev.data as { type?: string; href?: string };
      if (data?.type === "ay-browser-nav" && data.href) {
        setClickedLinks((c) => [...new Set([...c, data.href!])]);
        navigate(data.href);
      }
    };
    window.addEventListener("message", handler);
    return () => window.removeEventListener("message", handler);
  }, [navigate]);

  const goBack = () => {
    if (!canBack) return;
    const next = historyIndex - 1;
    const url = history[next];
    setHistoryIndex(next);
    setCurrentUrl(url);
    setAddressInput(url);
    setLoading(true);
    setFrameKey((k) => k + 1);
  };

  const goForward = () => {
    if (!canForward) return;
    const next = historyIndex + 1;
    const url = history[next];
    setHistoryIndex(next);
    setCurrentUrl(url);
    setAddressInput(url);
    setLoading(true);
    setFrameKey((k) => k + 1);
  };

  const reload = () => {
    if (!currentUrl) return;
    setLoading(true);
    setFrameKey((k) => k + 1);
  };

  const goHome = () => navigate(HOME);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!addressInput.trim()) return;
    navigate(addressInput.trim());
  };

  const onIframeLoad = () => {
    setLoading(false);
    try {
      const doc = iframeRef.current?.contentDocument;
      const title = doc?.title;
      if (title) setPageTitle(title);
    } catch {
      /* cross-origin guard */
    }
  };

  const sandboxAttr = safeMode
    ? "allow-same-origin allow-forms allow-popups"
    : "allow-same-origin allow-scripts allow-forms allow-popups allow-modals";

  const securityColor = check?.blacklisted
    ? "text-danger"
    : check && check.trustScore < 50
      ? "text-warning"
      : "text-safe";

  return (
    <div className="flex min-h-[calc(100vh-4rem)] flex-col bg-[#202124]">
      {/* Tab strip */}
      <div className="flex items-end gap-1 border-b border-[#3c4043] bg-[#202124] px-2 pt-2">
        <div className="flex max-w-xs items-center gap-2 rounded-t-lg bg-[#35363a] px-4 py-2 text-xs text-[#e8eaed]">
          <AYLogoInline className="text-sm" />
          <span className="truncate">{pageTitle}</span>
        </div>
        <button
          type="button"
          onClick={() => { setCurrentUrl(null); setAddressInput(""); setPageTitle(t.ayBrowser.newTab); }}
          className="mb-1 rounded-full px-2 py-1 text-[#9aa0a6] hover:bg-[#35363a]"
          title={t.ayBrowser.newTab}
        >
          +
        </button>
      </div>

      {/* Chrome toolbar */}
      <div className="flex flex-wrap items-center gap-2 border-b border-[#3c4043] bg-[#35363a] px-3 py-2">
        <div className="flex gap-1">
          <NavBtn onClick={goBack} disabled={!canBack} title={t.ayBrowser.back}>←</NavBtn>
          <NavBtn onClick={goForward} disabled={!canForward} title={t.ayBrowser.forward}>→</NavBtn>
          <NavBtn onClick={reload} disabled={!currentUrl} title={t.ayBrowser.reload}>↻</NavBtn>
          <NavBtn onClick={goHome} title={t.ayBrowser.home}>⌂</NavBtn>
        </div>

        <form onSubmit={onSubmit} className="flex min-w-0 flex-1 items-center gap-2">
          <span className={`shrink-0 text-sm ${securityColor}`} title={check?.sslValid ? t.ayBrowser.secure : t.ayBrowser.notSecure}>
            {check?.sslValid ? "🔒" : "⚠"}
          </span>
          <input
            value={addressInput}
            onChange={(e) => setAddressInput(e.target.value)}
            placeholder={t.ayBrowser.searchPlaceholder}
            className="min-w-0 flex-1 rounded-full bg-[#202124] px-4 py-2 font-mono text-sm text-[#e8eaed] outline-none ring-1 ring-[#5f6368] focus:ring-2 focus:ring-[#8ab4f8]"
          />
          {loading && <span className="h-4 w-4 shrink-0 animate-spin rounded-full border-2 border-[#8ab4f8] border-t-transparent" />}
        </form>

        <label className="flex shrink-0 cursor-pointer items-center gap-2 rounded-full bg-[#202124] px-3 py-1.5 text-[10px] text-[#9aa0a6]">
          <input type="checkbox" checked={safeMode} onChange={(e) => { setSafeMode(e.target.checked); setFrameKey((k) => k + 1); }} className="accent-[#8ab4f8]" />
          {t.ayBrowser.safeMode}
        </label>

        {currentUrl && (
          <button type="button" onClick={() => setShowReport(true)} className="shrink-0 rounded-full bg-[#202124] px-3 py-1.5 font-mono text-[10px] text-[#8ab4f8]">
            {t.ayBrowser.endSession}
          </button>
        )}
      </div>

      {check?.blacklisted && (
        <div className="bg-[#5c2b2b] px-4 py-2 text-center text-xs text-[#f28b82]">
          ⚠ {t.ayBrowser.listed} — {check.recommendation}
        </div>
      )}

      {err && <div className="bg-[#5c2b2b] px-4 py-2 text-center text-xs text-[#f28b82]">{err}</div>}

      {/* Content */}
      <div className="relative flex-1 bg-white">
        {!currentUrl ? (
          <NewTabPage
            onSearch={(q) => navigate(q)}
            placeholder={t.ayBrowser.searchPlaceholder}
            title={t.ayBrowser.title}
            subtitle={t.ayBrowser.subtitle}
          />
        ) : (
          <iframe
            ref={iframeRef}
            key={`${currentUrl}-${safeMode}-${frameKey}`}
            title={pageTitle}
            src={proxySrc(currentUrl, safeMode)}
            sandbox={sandboxAttr}
            className="h-[calc(100vh-10rem)] w-full border-0 bg-white"
            onLoad={onIframeLoad}
            referrerPolicy="no-referrer"
          />
        )}
      </div>

      {showReport && currentUrl && (
        <ReportModal
          t={t}
          url={currentUrl}
          clickedLinks={clickedLinks}
          durationSec={Math.round((Date.now() - startTime.current) / 1000)}
          check={check}
          onClose={() => setShowReport(false)}
          onNew={() => { setShowReport(false); setCurrentUrl(null); setAddressInput(""); startTime.current = Date.now(); }}
        />
      )}
    </div>
  );
}

function NavBtn({ children, onClick, disabled, title }: { children: React.ReactNode; onClick: () => void; disabled?: boolean; title: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      title={title}
      className="flex h-8 w-8 items-center justify-center rounded-full text-[#e8eaed] hover:bg-[#454649] disabled:opacity-30"
    >
      {children}
    </button>
  );
}

function NewTabPage({ onSearch, placeholder, title, subtitle }: { onSearch: (q: string) => void; placeholder: string; title: string; subtitle: string }) {
  const [q, setQ] = useState("");
  return (
    <div className="flex h-[calc(100vh-10rem)] flex-col items-center justify-center bg-[#202124] px-4">
      <h1 className="mb-2 text-4xl font-bold text-[#e8eaed]">
        <span className="text-[#8ab4f8]">A</span>Y
      </h1>
      <p className="mb-8 text-sm text-[#9aa0a6]">{subtitle}</p>
      <form
        onSubmit={(e) => { e.preventDefault(); if (q.trim()) onSearch(q.trim()); }}
        className="w-full max-w-xl"
      >
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={placeholder}
          autoFocus
          className="w-full rounded-full bg-[#303134] px-6 py-4 text-center text-lg text-[#e8eaed] shadow-lg outline-none ring-1 ring-[#5f6368] focus:ring-2 focus:ring-[#8ab4f8]"
        />
      </form>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        {[
          { label: "Google", url: "https://www.google.com" },
          { label: "Wikipedia", url: "https://www.wikipedia.org" },
          { label: "GitHub", url: "https://github.com" },
        ].map((s) => (
          <button
            key={s.url}
            type="button"
            onClick={() => onSearch(s.url)}
            className="rounded-full border border-[#5f6368] px-4 py-2 text-xs text-[#9aa0a6] hover:bg-[#303134]"
          >
            {s.label}
          </button>
        ))}
      </div>
    </div>
  );
}

function ReportModal({
  t,
  url,
  clickedLinks,
  durationSec,
  check,
  onClose,
  onNew,
}: {
  t: ReturnType<typeof useTranslation>["t"];
  url: string;
  clickedLinks: string[];
  durationSec: number;
  check: BrowserCheck | null;
  onClose: () => void;
  onNew: () => void;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
      <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-[#5f6368] bg-[#303134] p-6 text-[#e8eaed]">
        <h2 className="font-mono text-lg font-bold text-[#81c995]">{t.ayBrowser.reportTitle}</h2>
        <p className="mt-2 break-all font-mono text-xs text-[#9aa0a6]">{url}</p>
        <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
          <div className="rounded-xl bg-[#202124] p-3">
            <p className="text-[10px] text-[#9aa0a6]">{t.ayBrowser.sessionDuration}</p>
            <p className="text-xl font-bold text-[#81c995]">{durationSec}s</p>
          </div>
          <div className="rounded-xl bg-[#202124] p-3">
            <p className="text-[10px] text-[#9aa0a6]">{t.ayBrowser.trustScore}</p>
            <p className="text-xl font-bold">{check ? `${check.trustScore}/100` : "—"}</p>
          </div>
        </div>
        <p className="mt-4 font-mono text-xs text-[#8ab4f8]">{t.ayBrowser.clickedLinks}</p>
        {clickedLinks.length === 0 ? (
          <p className="text-sm text-[#9aa0a6]">{t.ayBrowser.noClicks}</p>
        ) : (
          <ul className="mt-2 max-h-24 space-y-1 overflow-y-auto">{clickedLinks.map((l) => <li key={l} className="break-all font-mono text-[10px]">{l}</li>)}</ul>
        )}
        <ExportButtons
          data={{ platform: "AY Cyber Shield", browser: "AY Browser", url, clickedLinks, durationSec, check }}
          filename={`ay-browser-${Date.now()}.json`}
        />
        <div className="mt-4 flex gap-2">
          <button type="button" onClick={onNew} className="flex-1 rounded-xl bg-[#8ab4f8] py-2 font-mono text-sm font-bold text-[#202124]">{t.ayBrowser.newSession}</button>
          <button type="button" onClick={onClose} className="flex-1 rounded-xl border border-[#5f6368] py-2 font-mono text-sm">{t.ayBrowser.cancel}</button>
        </div>
      </div>
    </div>
  );
}
