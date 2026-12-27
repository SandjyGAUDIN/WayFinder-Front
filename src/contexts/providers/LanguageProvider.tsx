import {
  type PropsWithChildren,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  getLocale,
  type Locale,
  setCurrentLocale,
  syncDocumentLocale,
  translate as translateText,
  type TranslationKey,
  type TranslationParams,
} from "../../i18n/index.ts";
import { LanguageContext } from "../LanguageContext.ts";

export default function LanguageContextProvider({
  children,
}: PropsWithChildren) {
  const [locale, setLocaleState] = useState<Locale>(getLocale),
    setLocale = useCallback((nextLocale: Locale) => {
      setCurrentLocale(nextLocale);
      setLocaleState(nextLocale);
    }, []),
    translate = useCallback(
      (key: TranslationKey, params?: TranslationParams) =>
        translateText(key, params, locale),
      [locale],
    ),
    value = useMemo(
      () => ({ locale, setLocale, translate }),
      [locale, setLocale, translate],
    );

  useEffect(() => {
    syncDocumentLocale(locale);
  }, [locale]);

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}
