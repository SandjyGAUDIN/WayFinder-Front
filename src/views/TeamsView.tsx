import { Link } from "wouter";
import Loader from "../components/Loader.tsx";
import Stylesheet from "../components/Stylesheet.tsx";
import TeamCard from "../components/TeamCard.tsx";
import TeamsSearchBar from "../components/TeamSearchBar.tsx";
import TeamsFilters from "../components/TeamsFilters.tsx";
import TeamsPagination from "../components/TeamsPagination.tsx";
import TeamsTitle from "../components/TeamsTitle.tsx";
import { ROUTES } from "../config.ts";
import { useAuth } from "../contexts/AuthContext.ts";
import { useLanguage } from "../contexts/LanguageContext.ts";
import { useTeams } from "../hooks/useTeams.ts";

function TeamsView() {
  const {
      changeFilter,
      clearSearch,
      error,
      filter,
      isLoading,
      lastPage,
      nextPage,
      page,
      previousPage,
      query,
      searchInput,
      setSearchInput,
      submitSearch,
      teams,
      totalItems,
    } = useTeams(),
    { user } = useAuth(),
    { translate } = useLanguage();

  return (
    <>
      <Stylesheet href="/css/TeamView.css" />

      <div className="teamsview">
        <div className="teams-container">
          <TeamsTitle
            onClear={clearSearch}
            query={query}
            totalItems={totalItems}
          />

          <Link className="btn-app-primary" href={`${ROUTES.TEAMS}/new`}>
            <span>{translate("teams.create")}</span>
          </Link>

          <TeamsSearchBar
            onChange={setSearchInput}
            onSubmit={submitSearch}
            value={searchInput}
          />

          <TeamsFilters current={filter} onChange={changeFilter} />

          {error && (
            <div className="alert alert-danger" role="alert">
              {error}
            </div>
          )}

          {isLoading && <Loader />}

          {!isLoading && !error && teams.length === 0 && (
            <p className="teams-empty">{translate("teams.empty")}</p>
          )}

          {!isLoading && teams.length > 0 && (
            <>
              <div className="team-grid">
                {teams.map((team) => (
                  <TeamCard
                    currentUserId={user?.id}
                    key={team.id}
                    team={team}
                  />
                ))}
              </div>

              <TeamsPagination
                lastPage={lastPage}
                onNext={nextPage}
                onPrevious={previousPage}
                page={page}
              />
            </>
          )}

          <Link href={ROUTES.HOME} className="btn-app-secondary">
            <div className="btn-icon-wrapper">
              <img
                className="btn-action-icon"
                src="/icons/home.png"
                alt={translate("common.backHome")}
              />
            </div>
            <span>{translate("common.backHome")}</span>
          </Link>
        </div>
      </div>
    </>
  );
}

export default TeamsView;
