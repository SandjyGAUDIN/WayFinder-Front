import { useState } from "react";
import { Link } from "wouter";
import { ROUTES } from "../config.ts";
import { useLanguage } from "../contexts/LanguageContext.ts";
import { useTreasureHunts } from "../hooks/useTreasureHunts.ts";
import { isPlural } from "../i18n/index.ts";
import { filterHunts, type HuntSort } from "../utils/hunt.ts";
import Hunt from "./Hunt.tsx";
import HuntsToolbar from "./HuntsToolbar.tsx";
import Loader from "./Loader.tsx";

export default function HuntsList() {
  const { error, hunts, isLoading } = useTreasureHunts(),
    { locale, translate } = useLanguage(),
    [search, setSearch] = useState<string>(""),
    [sort, setSort] = useState<HuntSort>("recent"),
    visibleHunts = filterHunts(hunts, search, sort);

  return (
    <section className="hunts" aria-labelledby="hunts-title">
      <h1 id="hunts-title" className="hunts-title">
        {translate("hunts.title")}
      </h1>
      <p className="hunts-subtitle">{translate("hunts.subtitle")}</p>

      <HuntsToolbar
        search={search}
        sort={sort}
        onSearchChange={setSearch}
        onSortChange={setSort}
      />

      {isLoading && <Loader label={translate("hunts.loading")} />}

      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}

      {!isLoading && !error && (
        <p className="hunts-count" aria-live="polite">
          {translate(
            isPlural(visibleHunts.length, locale)
              ? "hunts.availablePlural"
              : "hunts.available",
            { count: visibleHunts.length },
          )}
        </p>
      )}

      {visibleHunts.length > 0 && (
        <ul className="hunts-list">
          {visibleHunts.map((hunt) => (
            <Hunt key={hunt.id} hunt={hunt} />
          ))}
        </ul>
      )}

      {!isLoading && !error && visibleHunts.length === 0 && (
        <div className="hunts-empty">
          <i className="bi bi-compass" aria-hidden="true"></i>
          <p>{translate(hunts.length ? "hunts.emptySearch" : "hunts.empty")}</p>
          <Link href={`~${ROUTES.HOME}`} className="btn-app-primary">
            <span className="btn-icon-wrapper">
              <img src="/icons/enter.png" className="btn-action-icon" alt="" />
            </span>
            <span>{translate("hunts.joinWithCode")}</span>
          </Link>
        </div>
      )}
    </section>
  );
}
