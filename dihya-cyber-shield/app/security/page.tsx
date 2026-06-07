"use client";

import Link from "next/link";
import GlassCard from "@/components/GlassCard";
import PageTransition from "@/components/PageTransition";
import { useTranslation } from "@/hooks/useTranslation";

const items = ["ssl", "pentest", "zeroTrust", "encryption", "headers"] as const;

const STATUS: Record<(typeof items)[number], "sslStatus" | "pentestStatus" | "zeroTrustStatus" | "encryptionStatus" | "headersStatus"> = {
  ssl: "sslStatus",
  pentest: "pentestStatus",
  zeroTrust: "zeroTrustStatus",
  encryption: "encryptionStatus",
  headers: "headersStatus",
};

export default function SecurityPage() {
  const { t } = useTranslation();

  return (
    <PageTransition>
      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
        <div className="text-center">
          <span className="inline-block rounded-2xl border-2 border-[var(--safe)] bg-[var(--safe)]/10 px-6 py-2 font-mono text-lg font-bold text-safe shadow-[0_0_30px_rgba(0,229,160,0.2)]">
            ✓ {t.securityPage.badge}
          </span>
          <h1 className="mt-6 text-3xl font-bold">{t.securityPage.title}</h1>
          <p className="mt-2 text-muted">{t.securityPage.subtitle}</p>
        </div>

        <div className="mt-10 space-y-4">
          {items.map((key) => (
            <GlassCard key={key}>
              <h3 className="font-mono text-sm font-bold text-accent">{t.securityPage[key]}</h3>
              <p className="mt-2 text-sm text-muted">{t.securityPage[STATUS[key]]}</p>
            </GlassCard>
          ))}
        </div>

        <div className="mt-8 text-center">
          <Link href="/health" className="font-mono text-xs text-safe hover:underline">
            → {t.nav.health}
          </Link>
        </div>
      </div>
    </PageTransition>
  );
}
