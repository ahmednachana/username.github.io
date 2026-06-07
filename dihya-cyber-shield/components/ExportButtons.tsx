"use client";

import { useTranslation } from "@/hooks/useTranslation";

interface ExportButtonsProps {
  data: object;
  filename?: string;
}

export function exportJson(data: object, filename: string) {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  a.click();
  URL.revokeObjectURL(a.href);
}

export function exportHtmlReport(title: string, rows: Record<string, string>[]) {
  const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><title>${title}</title>
<style>body{font-family:system-ui;background:#0A0C10;color:#E0E0E0;padding:2rem}
h1{color:#00E5A0}table{width:100%;border-collapse:collapse;margin-top:1rem}
th,td{border:1px solid #15171C;padding:.5rem;text-align:start}th{background:#15171C;color:#2B7EFE}
.danger{color:#FF3A4D}.safe{color:#00E5A0}.warn{color:#FFB74D}</style></head><body>
<h1>A7 — ${title}</h1><p>Generated: ${new Date().toISOString()}</p>
<table><thead><tr>${Object.keys(rows[0] ?? {}).map((k) => `<th>${k}</th>`).join("")}</tr></thead>
<tbody>${rows.map((r) => `<tr>${Object.values(r).map((v) => `<td>${v}</td>`).join("")}</tr>`).join("")}
</tbody></table><p><small>Print this page (Ctrl+P) to save as PDF.</small></p></body></html>`;
  const w = window.open("", "_blank");
  if (w) {
    w.document.write(html);
    w.document.close();
  }
}

export default function ExportButtons({ data, filename = "a7-report.json" }: ExportButtonsProps) {
  const { t } = useTranslation();

  return (
    <div className="flex flex-wrap gap-2">
      <button
        type="button"
        onClick={() => exportJson(data, filename)}
        className="rounded-xl border border-[var(--safe)]/40 px-4 py-2 font-mono text-xs text-[var(--safe)] hover:bg-[var(--safe)]/10"
      >
        {t.export.json}
      </button>
      <button
        type="button"
        onClick={() => {
          const rows = Array.isArray(data)
            ? (data as Record<string, string>[])
            : [data as Record<string, string>];
          exportHtmlReport(t.export.reportTitle, rows);
        }}
        className="rounded-xl border border-[var(--accent)]/40 px-4 py-2 font-mono text-xs text-[var(--accent)] hover:bg-[var(--accent)]/10"
      >
        {t.export.pdf}
      </button>
    </div>
  );
}
