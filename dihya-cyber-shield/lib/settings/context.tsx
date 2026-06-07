"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

const SETTINGS_KEY = "a7-settings";

export type ThemeMode = "dark" | "light";

export interface AppSettings {
  soundEnabled: boolean;
  reducedMotion: boolean;
  theme: ThemeMode;
  notifications: boolean;
}

const defaults: AppSettings = {
  soundEnabled: true,
  reducedMotion: true,
  theme: "dark",
  notifications: false,
};

interface SettingsContextValue {
  settings: AppSettings;
  updateSettings: (patch: Partial<AppSettings>) => void;
  bootComplete: boolean;
  bootReady: boolean;
  completeBoot: () => void;
}

const SettingsContext = createContext<SettingsContextValue | null>(null);

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<AppSettings>(defaults);
  const [bootComplete, setBootComplete] = useState(true);
  const [bootReady, setBootReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(SETTINGS_KEY) ?? localStorage.getItem("ay-settings");
      if (raw) setSettings({ ...defaults, ...JSON.parse(raw) });
      if (sessionStorage.getItem("a7-boot-replay") === "1" || sessionStorage.getItem("ay-boot-replay") === "1") {
        sessionStorage.removeItem("a7-boot-replay");
        sessionStorage.removeItem("ay-boot-replay");
        setBootComplete(false);
      }
    } catch {
      /* ignore */
    }
    setBootReady(true);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", settings.theme);
  }, [settings.theme]);

  const updateSettings = useCallback((patch: Partial<AppSettings>) => {
    setSettings((prev) => {
      const next = { ...prev, ...patch };
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(next));
      if (patch.notifications && typeof Notification !== "undefined") {
        Notification.requestPermission();
      }
      return next;
    });
  }, []);

  const completeBoot = useCallback(() => {
    setBootComplete(true);
  }, []);

  const value = useMemo(
    () => ({ settings, updateSettings, bootComplete, bootReady, completeBoot }),
    [settings, updateSettings, bootComplete, bootReady, completeBoot]
  );

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}

export function useSettings() {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error("useSettings requires SettingsProvider");
  return ctx;
}
