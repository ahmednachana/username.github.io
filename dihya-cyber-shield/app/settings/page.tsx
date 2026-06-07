"use client";

import GlassCard from "@/components/GlassCard";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import CommanderProfile from "@/components/CommanderProfile";
import PageTransition from "@/components/PageTransition";
import { useTranslation } from "@/hooks/useTranslation";
import { useSettings, type ThemeMode } from "@/lib/settings/context";

export default function SettingsPage() {
  const { t } = useTranslation();
  const { settings, updateSettings } = useSettings();

  const replayBoot = () => {
    sessionStorage.setItem("a7-boot-replay", "1");
    window.location.reload();
  };

  return (
    <PageTransition>
      <div className="mx-auto max-w-xl px-4 py-10">
        <h1 className="text-center text-3xl font-bold text-safe">{t.settings.title}</h1>
        <p className="mt-2 text-center text-sm text-muted">{t.settings.subtitle}</p>

        <div className="mt-8 flex justify-center">
          <CommanderProfile size="lg" />
        </div>

        <GlassCard className="mt-8 space-y-6">
          <div>
            <p className="mb-2 font-mono text-xs text-muted">{t.settings.language}</p>
            <LanguageSwitcher />
          </div>

          <div>
            <p className="mb-2 font-mono text-xs text-muted">{t.settings.theme}</p>
            <div className="flex gap-2">
              {(["dark", "light"] as ThemeMode[]).map((th) => (
                <button
                  key={th}
                  type="button"
                  onClick={() => updateSettings({ theme: th })}
                  className={`rounded-xl px-4 py-2 font-mono text-xs ${
                    settings.theme === th ? "bg-[var(--accent)] text-white" : "border border-dim text-muted"
                  }`}
                >
                  {th === "dark" ? t.settings.themeDark : t.settings.themeLight}
                </button>
              ))}
            </div>
          </div>

          <label className="flex cursor-pointer items-center justify-between gap-4">
            <div>
              <p className="font-mono text-sm">{t.settings.notifications}</p>
              <p className="text-xs text-muted">{t.settings.notificationsDesc}</p>
            </div>
            <input type="checkbox" checked={settings.notifications} onChange={(e) => updateSettings({ notifications: e.target.checked })} className="h-5 w-5 accent-[var(--safe)]" />
          </label>

          <label className="flex cursor-pointer items-center justify-between gap-4">
            <div>
              <p className="font-mono text-sm">{t.settings.sound}</p>
              <p className="text-xs text-muted">{t.settings.soundDesc}</p>
            </div>
            <input type="checkbox" checked={settings.soundEnabled} onChange={(e) => updateSettings({ soundEnabled: e.target.checked })} className="h-5 w-5 accent-[var(--safe)]" />
          </label>

          <label className="flex cursor-pointer items-center justify-between gap-4">
            <div>
              <p className="font-mono text-sm">{t.settings.motion}</p>
              <p className="text-xs text-muted">{t.settings.motionDesc}</p>
            </div>
            <input type="checkbox" checked={settings.reducedMotion} onChange={(e) => updateSettings({ reducedMotion: e.target.checked })} className="h-5 w-5 accent-[var(--accent)]" />
          </label>

          <button type="button" onClick={replayBoot} className="w-full rounded-xl border border-[var(--safe)]/40 py-3 font-mono text-sm text-safe hover:bg-[var(--safe)]/10">
            {t.settings.replayBoot}
          </button>

          <LinkRow href="/security" label={t.nav.security} />
          <LinkRow href="/docs" label={t.nav.docs} />
        </GlassCard>
      </div>
    </PageTransition>
  );
}

function LinkRow({ href, label }: { href: string; label: string }) {
  return (
    <a href={href} className="block text-center font-mono text-xs text-accent hover:underline">
      → {label}
    </a>
  );
}
