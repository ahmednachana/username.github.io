"use client";

import { ReactNode } from "react";
import { I18nProvider } from "@/lib/i18n/context";
import { SettingsProvider, useSettings } from "@/lib/settings/context";
import { ThreatAlertProvider } from "@/components/ThreatAlertProvider";
import BootScreen from "@/components/BootScreen";
import LoadingSplash from "@/components/LoadingSplash";

function Shell({ children }: { children: ReactNode }) {
  const { bootComplete, bootReady } = useSettings();
  if (!bootReady) return <LoadingSplash />;
  if (!bootComplete) return <BootScreen />;
  return <div className="relative flex min-h-screen flex-col">{children}</div>;
}

export default function AppProviders({ children }: { children: ReactNode }) {
  return (
    <I18nProvider>
      <SettingsProvider>
        <ThreatAlertProvider>
          <Shell>{children}</Shell>
        </ThreatAlertProvider>
      </SettingsProvider>
    </I18nProvider>
  );
}
