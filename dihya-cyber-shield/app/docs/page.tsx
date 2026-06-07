"use client";

import GlassCard from "@/components/GlassCard";
import PageTransition from "@/components/PageTransition";
import { useTranslation } from "@/hooks/useTranslation";

export default function DocsPage() {
  const { t } = useTranslation();

  return (
    <PageTransition>
      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
        <h1 className="text-3xl font-bold text-safe">{t.docs.title}</h1>
        <p className="mt-1 text-muted">{t.docs.subtitle}</p>

        <GlassCard className="mt-8 space-y-4">
          <a href="/api/openapi" target="_blank" rel="noreferrer" className="block font-mono text-sm text-accent hover:underline">
            {t.docs.viewSpec} → /api/openapi
          </a>
          <div className="rounded-xl bg-black/40 p-4">
            <p className="mb-2 font-mono text-xs text-muted">{t.docs.example}</p>
            <pre className="overflow-x-auto font-mono text-xs text-[var(--foreground)]">{`curl -X POST http://localhost:3000/api/scan-url \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer YOUR_A7_API_KEY" \\
  -d '{"url":"https://example.com","locale":"en"}'`}</pre>
          </div>
        </GlassCard>
      </div>
    </PageTransition>
  );
}
