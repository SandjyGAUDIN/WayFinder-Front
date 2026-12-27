import { Link } from "wouter";
import type { Enrollment } from "../../types/Enrollment.ts";
import { GAME_STATUS, ROUTES } from "../config.ts";
import { useTeamParticipations } from "../hooks/useTeamParticipation.ts";
import {
  formatHuntDuration,
  formatHuntRating,
  formatRiddlesCount,
} from "../utils/hunt.ts";
import Loader from "./Loader.tsx";

interface TeamParticipationsProps {
  teamId: number;
}

/**
 * Returns the label summarizing the progress of a team on a hunt
 */
function getProgressLabel(enrollments: Enrollment[]): string {
  if (enrollments.every((item) => item.status === GAME_STATUS.FINISHED)) {
    return "Terminée";
  }

  return enrollments.some(
    (item) =>
      item.status === GAME_STATUS.IN_PROGRESS ||
      item.status === GAME_STATUS.PAUSED,
  )
    ? "En cours"
    : "Pas commencée";
}

/**
 * Treasure hunts a team has taken part in
 */
function TeamParticipations({ teamId }: TeamParticipationsProps) {
  const { isLoading, participations } = useTeamParticipations(teamId);

  return (
    <section className="team-panel">
      <h2 className="team-panel-title">Chasses jouées</h2>

      {isLoading && <Loader label="Chargement des parties..." />}

      {!isLoading && participations.length === 0 && (
        <p className="team-panel-empty">
          Cette équipe n&apos;a pas encore joué.
        </p>
      )}

      <ul className="team-hunts">
        {participations.map(({ enrollments, hunt }) => (
          <li className="hunt-card" key={hunt.id}>
            <Link
              className="hunt-card-link"
              href={`${ROUTES.HUNTS}/${hunt.id.toString()}`}
            >
              <div className="hunt-card-header">
                <h3 className="hunt-card-title">{hunt.title}</h3>
                <span className="team-badge team-badge--count">
                  {getProgressLabel(enrollments)}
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

export default TeamParticipations;
