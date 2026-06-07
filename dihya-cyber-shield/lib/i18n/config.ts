export const locales = ["en", "ar", "rif"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";
export const rtlLocales: Locale[] = ["ar"];
export function isRtl(locale: Locale): boolean {
  return rtlLocales.includes(locale);
}
export const LOCALE_STORAGE_KEY = "ay-locale";
