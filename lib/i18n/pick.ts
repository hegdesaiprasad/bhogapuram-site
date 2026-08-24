import type { Locale } from "./config";

export function pickCopy<T>(locale: Locale, en: T, te: T): T {
  return locale === "te" ? te : en;
}
