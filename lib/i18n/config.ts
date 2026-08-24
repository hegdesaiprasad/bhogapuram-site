export const locales = ["en", "te"] as const;

export type Locale = (typeof locales)[number];

/** English is the default; Telugu is opt-in via the language switcher. */
export const DEFAULT_LOCALE: Locale = "en";

export const LOCALE_COOKIE = "bhogaapuram-locale";

export const LOCALE_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

export function isLocale(value: unknown): value is Locale {
  return value === "en" || value === "te";
}

export function htmlLang(locale: Locale): string {
  return locale === "te" ? "te-IN" : "en-IN";
}

export function ogLocale(locale: Locale): string {
  return locale === "te" ? "te_IN" : "en_IN";
}

export function dateLocale(locale: Locale): string {
  return locale === "te" ? "te-IN" : "en-IN";
}

export const localeLabels: Record<Locale, { short: string; native: string }> = {
  en: { short: "EN", native: "English" },
  te: { short: "TE", native: "తెలుగు" },
};
