import type { Locale } from "./config";
import type { Dictionary } from "./dictionaries/en";
import { en } from "./dictionaries/en";
import { te } from "./dictionaries/te";
import { getLocale } from "./get-locale";

const dictionaries: Record<Locale, Dictionary> = { en, te };

export type { Dictionary };

export function getDictionarySync(locale: Locale): Dictionary {
  return dictionaries[locale] ?? en;
}

export async function getDictionary(locale?: Locale): Promise<Dictionary> {
  const resolved = locale ?? (await getLocale());
  return getDictionarySync(resolved);
}

export { en, te };
