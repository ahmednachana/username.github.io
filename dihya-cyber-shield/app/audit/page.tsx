"use client";

import { useEffect, useState } from "react";
import GlassCard from "@/components/GlassCard";
import PageTransition from "@/components/PageTransition";
import { useTranslation } from "@/hooks/useTranslation";

interface AuditEntry {
  id: string;
  action: string;
  resource: string;
  detail: string | null;
  status: string;
  ip: string | null;
  createdAt: string;
}

export default function AuditPage() {
  const { t } = useTranslation();
  const [logs, setLogs] = useState<AuditEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/audit")
      .then((r) => r.json())
      .then((d) => setLogs(d.data?.logs ?? []))
      .finally(() => setLoading(false));
  }, []);

  return (
    <PageTransition>
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <h1 className="text-3xl font-bold text-safe">{t.audit.title}</h1>
        <p className="mt-1 text-muted">{t.audit.subtitle}</p>

        <GlassCard className="mt-8 overflow-x-auto p-0">
          {loading ? (
            <p className="p-6 font-mono text-sm text-muted">{t.audit.loading}</p>
          ) : logs.length === 0 ? (
            <p className="p-6 font-mono text-sm text-muted">{t.audit.empty}</p>
          ) : (
            <table className="w-full min-w-[640px] text-start text-sm">
              <thead>
                <tr className="border-b border-dim font-mono text-[10px] uppercase tracking-wider text-muted">
                  <th className="p-3">{t.audit.time}</th>
                  <th className="p-3">{t.audit.action}</th>
                  <th className="p-3">{t.audit.resource}</th>
                  <th className="p-3">{t.audit.status}</th>
                  <th className="p-3">{t.audit.ip}</th>
                </tr>
              </thead>
              <tbody>
                {logs.map((log) => (
                  <tr key={log.id} className="border-b border-dim/50 hover:bg-white/5">
                    <td className="p-3 font-mono text-xs text-muted">{new Date(log.createdAt).toLocaleString()}</td>
                    <td className="p-3 font-mono text-xs text-accent">{log.action}</td>
                    <td className="max-w-[200px] truncate p-3 text-xs">{log.resource}</td>
                    <td className={`p-3 font-mono text-xs ${log.status === "success" ? "text-safe" : log.status === "blocked" ? "text-warning" : "text-danger"}`}>
                      {log.status}
                    </td>
                    <td className="p-3 font-mono text-xs text-muted">{log.ip ?? "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </GlassCard>
      </div>
    </PageTransition>
  );
}
