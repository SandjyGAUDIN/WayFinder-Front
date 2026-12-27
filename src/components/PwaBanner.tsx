import { useLanguage } from "../contexts/LanguageContext.ts";
import { usePWA } from "../hooks/usePWA.ts";
import Stylesheet from "./Stylesheet.tsx";

export default function PwaBanner() {
  const { checkNetwork, needRefresh, networkError, updateApp } = usePWA(),
    { translate } = useLanguage();

  if (!networkError && !needRefresh) {
    return null;
  }

  function handleReload() {
    checkNetwork().catch(() => null);
  }

  return (
    <>
      <Stylesheet href="/css/Pwa.css" />
      {networkError ? (
        <div className="pwa-banner pwa-banner-offline" role="status">
          <span>{translate("pwa.offline")}</span>
          <button
            className="pwa-banner-button"
            type="button"
            onClick={handleReload}
          >
            {translate("pwa.reload")}
          </button>
        </div>
      ) : null}

      {needRefresh ? (
        <div className="pwa-banner" role="status">
          <span>{translate("pwa.updateAvailable")}</span>
          <button
            className="pwa-banner-button"
            type="button"
            onClick={updateApp}
          >
            {translate("pwa.update")}
          </button>
        </div>
      ) : null}
    </>
  );
}
