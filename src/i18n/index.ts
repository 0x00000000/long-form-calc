import { useLocales } from "expo-localization";

import { useIsHydrated } from "@/hooks/useIsHydrated";

import { de } from "./de";
import { en, type TranslationKey, type Translations } from "./en";
import { fr } from "./fr";
import { ru } from "./ru";
import { uk } from "./uk";

export type { TranslationKey } from "./en";

// The only place languages are listed. To add one, add a file next to en.ts
// and an entry here (and its code to supportedLocales in app.json).
const LANGUAGES = { en, de, fr, ru, uk } satisfies Record<string, Translations>;

type Language = keyof typeof LANGUAGES;

const DEFAULT_LANGUAGE: Language = "en";

function isLanguage(code: string | null): code is Language {
  return code !== null && Object.hasOwn(LANGUAGES, code);
}

// Returns t(key), the text for key in the user's language: the first of the
// device's preferred languages that the app supports, else English.
// The web export is prerendered in English, so the first client render uses
// English too (to match the HTML) and switches once hydrated.
export function useTranslation(): (key: TranslationKey) => string {
  const isHydrated = useIsHydrated();
  const locales = useLocales(); // rerenders when the device language changes

  const language = isHydrated
    ? locales.map((locale) => locale.languageCode).find(isLanguage) ?? DEFAULT_LANGUAGE
    : DEFAULT_LANGUAGE;

  const translations = LANGUAGES[language];
  return (key) => translations[key];
}
