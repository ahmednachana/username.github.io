"use client";

import { useTranslation } from "@/hooks/useTranslation";
import { locales, type Locale } from "@/lib/i18n/config";

export default function LanguageSwitcher() {
  const { locale, setLocale } = useTranslation();
  return (
    <div className="flex gap-1 rounded-lg border border-[#00ff88]/20 bg-black/60 p-1">
      {locales.map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => setLocale(l)}
          className={`rounded px-2 py-1 font-mono text-xs ${
            locale === l ? "bg-[#00ff88]/20 text-[#00ff88]" : "text-gray-500"
          }`}
        >
          {l === "en" ? "EN" : l === "ar" ? "AR" : "RIF"}
        </button>
      ))}
    </div>
  );
}
