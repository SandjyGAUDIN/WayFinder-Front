import { createContext, useContext } from "react";
import {
  type Locale,
  translate,
  type TranslationKey,
  type TranslationParams,
} from "../i18n/index.ts";

interface LanguageContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  translate: (key: TranslationKey, params?: TranslationParams) => string;
}

export const LanguageContext = createContext<LanguageContextValue>({
  locale: "fr",
  setLocale: () => {
    /* empty */
  },
  translate,
});

export function useLanguage() {
  return useContext(LanguageContext);
}
