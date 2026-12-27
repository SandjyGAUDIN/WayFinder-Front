import { useLanguage } from "../contexts/LanguageContext.ts";
import { type Locale, SUPPORTED_LOCALES } from "../i18n/index.ts";

const LOCALE_LABELS: Record<Locale, { name: string; short: string }> = {
  en: { name: "English", short: "EN" },
  fr: { name: "Français", short: "FR" },
};

export default function LanguageSwitcher() {
  const { locale, setLocale, translate } = useLanguage();

  return (
    <div
      className="language-switcher"
      role="group"
      aria-label={translate("header.languageSwitcher")}
    >
      {SUPPORTED_LOCALES.map((option) => {
        const isActive = option === locale,
          { name, short } = LOCALE_LABELS[option];

        return (
          <button
            key={option}
            type="button"
            className={`language-switcher-button${isActive ? " language-switcher-button-active" : ""}`}
            aria-pressed={isActive}
            aria-label={name}
            title={name}
            onClick={() => {
              setLocale(option);
            }}
          >
            {short}
          </button>
        );
      })}
    </div>
  );
}
