import { Link } from "wouter";
import { ROUTES } from "../config.ts";
import { useLanguage } from "../contexts/LanguageContext.ts";
import { useTeamHunts } from "../hooks/useTeamHunts.ts";
import {
  formatHuntDuration,
  formatHuntRating,
  formatRiddlesCount,
} from "../utils/hunt.ts";
import Loader from "./Loader.tsx";

interface TeamHuntsProps {
  teamId: number;
}

function TeamHunts({ teamId }: TeamHuntsProps) {
  const { translate } = useLanguage(),
    { hunts, isLoading } = useTeamHunts(teamId);

  return (
    <section className="team-panel">
      <h2 className="team-panel-title">{translate("teams.hunts")}</h2>

      {isLoading && <Loader label={translate("teams.huntsLoading")} />}

      {!isLoading && hunts.length === 0 && (
        <p className="team-panel-empty">{translate("teams.noHunts")}</p>
      )}

      <ul className="team-hunts">
        {hunts.map((hunt) => (
          <li className="hunt-card" key={hunt.id}>
            <Link
              className="hunt-card-link"
              href={`${ROUTES.HUNTS}/${hunt.id.toString()}`}
            >
              <div className="hunt-card-header">
                <h3 className="hunt-card-title">{hunt.title}</h3>
                <span
                  className={`team-badge ${hunt.published ? "team-badge--own" : "team-badge--count"}`}
                >
                  {translate(
                    hunt.published ? "teams.published" : "teams.draft",
                  )}
                </span>
              </div>

              <p className="hunt-card-description">{hunt.description}</p>

              <div className="hunt-card-meta">
                <span className="hunt-pill">
                  <i className="bi bi-puzzle-fill" aria-hidden="true"></i>
                  {formatRiddlesCount(hunt)}
                </span>
                <span className="hunt-pill">
                  <i className="bi bi-clock-fill" aria-hidden="true"></i>
                  {formatHuntDuration(hunt)}
                </span>
                <span className="hunt-pill">
                  <i className="bi bi-star-fill" aria-hidden="true"></i>
                  {formatHuntRating(hunt)}
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default TeamHunts;
