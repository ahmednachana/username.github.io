"use client";

import Link from "next/link";
import BinaryMarquee from "@/components/home/BinaryMarquee";
import { useTranslation } from "@/hooks/useTranslation";
import CommanderProfile from "@/components/CommanderProfile";
import AYLogo from "@/components/brand/AYLogo";

const FOOTER_LINKS = [
  { href: "/recovery", key: "recovery" as const },
  { href: "/protection", key: "protection" as const },
  { href: "/tools/download", key: "download" as const },
  { href: "/cyber-map", key: "cyberMap" as const },
  { href: "/tools/social", key: "social" as const },
  { href: "/tools", key: "tools" as const },
  { href: "/browser", key: "browser" as const },
  { href: "/scan", key: "scanner" as const },
] as const;

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="footer-cinematic relative mt-auto overflow-hidden border-t border-accent/15">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-accent/[0.04] to-transparent" aria-hidden />
      <BinaryMarquee className="relative border-b border-accent/10 py-1.5 opacity-60" />

      <div className="relative mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <nav aria-label={t.footer.quickLinks} className="mb-8">
          <p className="mb-4 text-center font-mono text-[10px] font-bold tracking-widest text-accent sm:text-start">
            {t.footer.quickLinks}
          </p>
          <ul className="flex flex-wrap justify-center gap-2 sm:justify-start">
            {FOOTER_LINKS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-block rounded-xl border border-accent/20 bg-accent/5 px-3 py-2 font-mono text-[11px] text-muted transition hover:border-accent/40 hover:bg-accent/10 hover:text-accent"
                >
                  {t.footer.links[item.key]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex flex-col items-center gap-6 sm:flex-row sm:justify-between">
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-center">
            <AYLogo size="md" showName showTagline />
            <CommanderProfile size="sm" />
          </div>
          <div className="text-center font-mono text-xs sm:text-end">
            <p>
              <span className="font-bold text-safe">{t.brandFull}</span>
            </p>
            <p className="mt-1 text-[10px] text-safe/70">{t.brandTagline}</p>
            <p className="mt-1 text-[10px] text-accent/50">{t.footer.deploy}</p>
            <p className="mt-2 text-[10px] text-muted">{t.home.madeBy}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
