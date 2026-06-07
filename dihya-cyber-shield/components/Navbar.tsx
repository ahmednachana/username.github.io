"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useTranslation } from "@/hooks/useTranslation";
import LanguageSwitcher from "./LanguageSwitcher";
import AYLogo from "@/components/brand/AYLogo";
import { ARCHITECT_PHOTO } from "@/lib/constants/profile";

const NAV_ICONS: Record<string, string> = {
  home: "◈",
  protection: "🛡",
  recovery: "🔓",
  cyberMap: "🌍",
  tools: "⚙",
  scanner: "🔗",
  browser: "🌐",
  dashboard: "◉",
  history: "📋",
  settings: "⚙",
};

const LINKS = [
  { href: "/", key: "home" as const },
  { href: "/protection", key: "protection" as const, highlight: true },
  { href: "/recovery", key: "recovery" as const, highlight: true },
  { href: "/cyber-map", key: "cyberMap" as const },
  { href: "/tools", key: "tools" as const, match: "/tools" },
  { href: "/scan", key: "scanner" as const, match: "/scan" },
  { href: "/browser", key: "browser" as const },
  { href: "/dashboard", key: "dashboard" as const },
  { href: "/history", key: "history" as const },
  { href: "/settings", key: "settings" as const },
];

function isActive(pathname: string, href: string, match?: string) {
  const base = match ?? href;
  return pathname === href || (base !== "/" && pathname.startsWith(base));
}

export default function Navbar() {
  const pathname = usePathname() ?? "";
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);

  const linkClass = (active: boolean, highlight?: boolean) => {
    const chip = highlight
      ? active ? "nav-chip-danger nav-chip-active" : "nav-chip-danger"
      : active ? "nav-chip-active" : "";
    const color = active
      ? highlight ? "text-danger" : "text-safe"
      : highlight ? "text-danger/80" : "text-muted hover:text-accent";
    return `nav-link nav-chip relative px-2.5 py-2 font-mono text-[11px] transition ${chip} ${color}`;
  };

  return (
    <nav className="nav-glass sticky top-0 z-50 border-b border-accent/10">
      <div className="gradient-line absolute bottom-0 left-0 right-0 opacity-60" />
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2 sm:px-6">
        <AYLogo size="sm" showName showTagline={false} className="shrink-0" />

        <div className="hidden items-center gap-0.5 lg:flex">
          <LanguageSwitcher />
          <span className="nav-divider" aria-hidden />
          {LINKS.slice(0, 4).map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={linkClass(isActive(pathname, l.href, "match" in l ? l.match : undefined), "highlight" in l && l.highlight)}
            >
              <span aria-hidden>{NAV_ICONS[l.key]}</span>
              {t.nav[l.key as keyof typeof t.nav]}
            </Link>
          ))}
          <span className="nav-divider" aria-hidden />
          {LINKS.slice(4, 8).map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={linkClass(isActive(pathname, l.href, "match" in l ? l.match : undefined), "highlight" in l && l.highlight)}
            >
              <span aria-hidden>{NAV_ICONS[l.key]}</span>
              {t.nav[l.key as keyof typeof t.nav]}
            </Link>
          ))}
          <span className="nav-divider" aria-hidden />
          {LINKS.slice(8).map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={linkClass(isActive(pathname, l.href, "match" in l ? l.match : undefined), "highlight" in l && l.highlight)}
            >
              <span aria-hidden>{NAV_ICONS[l.key]}</span>
              {t.nav[l.key as keyof typeof t.nav]}
            </Link>
          ))}
          <Link href="/settings" className="ms-1 shrink-0" title={t.home.madeBy}>
            <span className="profile-frame relative block h-8 w-8 overflow-hidden rounded-full bg-[#0a0c10] ring-2 ring-accent/20 transition hover:ring-accent/50">
              <Image src={ARCHITECT_PHOTO} alt={t.home.madeBy} fill sizes="32px" className="object-cover object-[center_15%]" />
            </span>
          </Link>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <LanguageSwitcher />
          <button type="button" onClick={() => setOpen((v) => !v)} className="rounded-lg border border-accent/20 px-2 py-1 font-mono text-xs text-muted" aria-expanded={open}>
            {open ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-accent/10 bg-[var(--background)]/95 px-4 py-2 backdrop-blur-md lg:hidden">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className={linkClass(isActive(pathname, l.href, "match" in l ? l.match : undefined), "highlight" in l && l.highlight).replace("relative ", "block relative ")}>
              <span aria-hidden>{NAV_ICONS[l.key]} </span>
              {t.nav[l.key as keyof typeof t.nav]}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
