import type { Locale } from "./config";
import en from "@/locales/en.json";
import ar from "@/locales/ar.json";
import rif from "@/locales/rif.json";

export type Dictionary = typeof en;
const dictionaries: Record<Locale, Dictionary> = { en, ar, rif };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? dictionaries.en;
}
