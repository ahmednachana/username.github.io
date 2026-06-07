"use client";

import { useTranslation } from "@/hooks/useTranslation";

const THREATS = [
  { level: "safe", code: "AY-001" },
  { level: "accent", code: "AY-002" },
  { level: "danger", code: "AY-003" },
  { level: "safe", code: "AY-004" },
  { level: "accent", code: "AY-005" },
];

export default function ThreatTicker() {
  const { t } = useTranslation();
  const items = THREATS.map((th, i) => ({
    ...th,
    text: t.boot.steps[i % t.boot.steps.length],
  }));

  const stream = items.map((it) => `[${it.code}] ${it.text}`).join("  ◆  ");
  const repeated = `${stream}  ◆  ${stream}  ◆  `;

  return (
    <div className="threat-ticker overflow-hidden border-y border-danger/20 bg-danger/[0.04] py-2" aria-hidden>
      <div className="threat-ticker-track inline-flex whitespace-nowrap">
        <span className="font-mono text-[10px] tracking-wide text-danger/80">{repeated}</span>
        <span className="font-mono text-[10px] tracking-wide text-danger/80">{repeated}</span>
      </div>
    </div>
  );
}
