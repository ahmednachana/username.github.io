"use client";

import Link from "next/link";
import { useTranslation } from "@/hooks/useTranslation";

export default function OpenInAYBrowser({ url, className = "" }: { url: string; className?: string }) {
  const { t } = useTranslation();
  if (!url?.trim()) return null;

  const href = `/browser?url=${encodeURIComponent(url.trim())}`;

  return (
    <Link
      href={href}
      className={`inline-flex items-center gap-2 rounded-2xl border border-[var(--accent)]/40 bg-[var(--accent)]/10 px-4 py-2 font-mono text-xs text-[var(--accent)] transition hover:bg-[var(--accent)]/20 hover:shadow-[0_0_16px_rgba(43,126,254,0.25)] ${className}`}
    >
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
      {t.ayBrowser.openInBrowser}
    </Link>
  );
}
