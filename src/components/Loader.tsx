import { useLanguage } from "../contexts/LanguageContext.ts";
import Stylesheet from "./Stylesheet.tsx";

interface LoaderProps {
  isSmall?: boolean;
  label?: string;
}

export default function Loader({ isSmall = false, label }: LoaderProps) {
  const { translate } = useLanguage(),
    resolvedLabel = label ?? translate("common.loading");

  if (isSmall) {
    return (
      <span
        className="loader loader-small"
        role="status"
        aria-label={resolvedLabel}
      >
        <Stylesheet href="/css/Loader.css" />
      </span>
    );
  }

  return (
    <div className="loader-container" role="status">
      <Stylesheet href="/css/Loader.css" />
      <div className="loader" aria-hidden="true"></div>
      <p className="loader-text">{resolvedLabel}</p>
    </div>
  );
}
