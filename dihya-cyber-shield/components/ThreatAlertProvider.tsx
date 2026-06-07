"use client";

import { createContext, useCallback, useContext, useState, type ReactNode } from "react";
import { useSettings } from "@/lib/settings/context";

export interface ThreatAlert {
  id: string;
  title: string;
  message: string;
  severity: "danger" | "warning";
}

const ThreatAlertContext = createContext<{
  alerts: ThreatAlert[];
  pushAlert: (a: Omit<ThreatAlert, "id">) => void;
  dismiss: (id: string) => void;
} | null>(null);

export function ThreatAlertProvider({ children }: { children: ReactNode }) {
  const [alerts, setAlerts] = useState<ThreatAlert[]>([]);
  const { settings } = useSettings();

  const pushAlert = useCallback((a: Omit<ThreatAlert, "id">) => {
    const id = crypto.randomUUID();
    setAlerts((prev) => [...prev, { ...a, id }]);
    if (
      settings.notifications &&
      typeof window !== "undefined" &&
      "Notification" in window &&
      Notification.permission === "granted"
    ) {
      new Notification(a.title, { body: a.message });
    }
  }, [settings.notifications]);

  const dismiss = useCallback((id: string) => {
    setAlerts((prev) => prev.filter((x) => x.id !== id));
  }, []);

  return (
    <ThreatAlertContext.Provider value={{ alerts, pushAlert, dismiss }}>
      {children}
      <div className="fixed bottom-4 end-4 z-[9998] flex max-w-sm flex-col gap-2">
        {alerts.map((a) => (
          <div
            key={a.id}
            role="alert"
            className={`animate-fade-in rounded-2xl border p-4 shadow-xl backdrop-blur-md ${
              a.severity === "danger"
                ? "border-[var(--danger)]/50 bg-[var(--surface)] text-[var(--danger)]"
                : "border-[var(--warning)]/50 bg-[var(--surface)] text-[var(--warning)]"
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="font-mono text-sm font-bold">{a.title}</p>
                <p className="mt-1 text-xs text-[var(--muted)]">{a.message}</p>
              </div>
              <button type="button" onClick={() => dismiss(a.id)} className="text-[var(--muted)] hover:text-white">
                ✕
              </button>
            </div>
          </div>
        ))}
      </div>
    </ThreatAlertContext.Provider>
  );
}

export function useThreatAlert() {
  const ctx = useContext(ThreatAlertContext);
  if (!ctx) throw new Error("useThreatAlert requires ThreatAlertProvider");
  return ctx;
}

export function notifyScanResult(
  push: (a: Omit<ThreatAlert, "id">) => void,
  status: string,
  target: string,
  labels: { danger: string; warning: string; dangerMsg: string; warningMsg: string }
) {
  if (status === "DANGEROUS") {
    push({ title: labels.danger, message: `${target}: ${labels.dangerMsg}`, severity: "danger" });
  } else if (status === "SUSPICIOUS") {
    push({ title: labels.warning, message: `${target}: ${labels.warningMsg}`, severity: "warning" });
  }
}
