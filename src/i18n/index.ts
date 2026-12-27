import { en } from "./locales/en.ts";
import { fr, type TranslationKey } from "./locales/fr.ts";

export type Locale = "en" | "fr";
export type TranslationParams = Record<string, number | string>;
export type { TranslationKey };

const INTL_LOCALES: Record<Locale, string> = {
    en: "en-US",
    fr: "fr-FR",
  },
  LOCALE_STORAGE_KEY = "locale",
  SUPPORTED_LOCALES: readonly Locale[] = ["fr", "en"],
  TRANSLATIONS: Record<Locale, Record<TranslationKey, string>> = { en, fr };

export { SUPPORTED_LOCALES };

function isLocale(value: string | null): value is Locale {
  return value === "fr" || value === "en";
}

function detectInitialLocale(): Locale {
  if (typeof window === "undefined") {
    return "fr";
  }

  const stored = localStorage.getItem(LOCALE_STORAGE_KEY);

  if (isLocale(stored)) {
    return stored;
  }

  return navigator.language.toLowerCase().startsWith("en") ? "en" : "fr";
}

let currentLocale: Locale = detectInitialLocale();

export function getLocale(): Locale {
  return currentLocale;
}

export function getIntlLocale(locale: Locale = currentLocale): string {
  return INTL_LOCALES[locale];
}

export function isPlural(
  count: number,
  locale: Locale = currentLocale,
): boolean {
  return locale === "fr" ? count > 1 : count !== 1;
}

export function translate(
  key: TranslationKey,
  params?: TranslationParams,
  locale: Locale = currentLocale,
): string {
  const template = TRANSLATIONS[locale][key];

  if (!params) {
    return template;
  }

  return template.replace(
    /\{\{(?<name>\w+)\}\}/gu,
    (match, paramName: string) =>
      paramName in params ? String(params[paramName]) : match,
  );
}

export function syncDocumentLocale(locale: Locale): void {
  if (typeof document === "undefined") {
    return;
  }

  document.documentElement.lang = locale;

  const descriptionMeta = document.querySelector('meta[name="description"]');

  if (descriptionMeta) {
    descriptionMeta.setAttribute(
      "content",
      TRANSLATIONS[locale]["app.description"],
    );
  }
}

export function setCurrentLocale(locale: Locale): void {
  currentLocale = locale;

  if (typeof window !== "undefined") {
    localStorage.setItem(LOCALE_STORAGE_KEY, locale);
  }

  syncDocumentLocale(locale);
}
