import { Link } from "wouter";
import type { GameStatus } from "../../types/Game.ts";
import type { TreasureHunt } from "../../types/TreasureHunt.ts";
import { GAME_STATUS, ROUTES } from "../config.ts";
import { useLanguage } from "../contexts/LanguageContext.ts";
import { type PlayMode, useHuntPlay } from "../hooks/useHuntPlay.ts";
import type { TranslationKey } from "../i18n/index.ts";
import LeaderboardLink from "./LeaderboardLink.tsx";
import Loader from "./Loader.tsx";

interface HuntPlayActionsProps {
  hunt: TreasureHunt;
}

function getEnrollmentLabelKey(status: GameStatus): TranslationKey {
  return status === GAME_STATUS.NOT_STARTED
    ? "hunt.play.start"
    : "hunt.play.resume";
}

// eslint-disable-next-line max-lines-per-function
export default function HuntPlayActions({ hunt }: HuntPlayActionsProps) {
  const {
      enrollment,
      error,
      handleModeChange,
      isLoading,
      play,
      playMode,
      setTeamIri,
      teamIri,
      teams,
      user,
    } = useHuntPlay(hunt),
    { translate } = useLanguage();

  if (!user) {
    return (
      <div className="hunt-play">
        <Link href={`~${ROUTES.LOGIN}`} className="btn-app-primary">
          <span className="btn-icon-wrapper">
            <i className="bi bi-box-arrow-in-right" aria-hidden="true"></i>
          </span>
          <span>{translate("hunt.play.loginToPlay")}</span>
        </Link>
        <LeaderboardLink huntId={hunt.id} />
      </div>
    );
  }

  if (enrollment?.status === GAME_STATUS.FINISHED) {
    return (
      <div className="hunt-play">
        <p className="hunt-play-done">
          <i className="bi bi-check-circle-fill" aria-hidden="true"></i>
          {translate("hunt.play.alreadyParticipated")}
        </p>
        <LeaderboardLink huntId={hunt.id} />
      </div>
    );
  }

  if (enrollment) {
    return (
      <div className="hunt-play">
        <Link
          href={`~${ROUTES.GAME}/${enrollment.id.toString()}`}
          className="btn-app-primary"
        >
          <span className="btn-icon-wrapper">
            <i className="bi bi-play-circle-fill" aria-hidden="true"></i>
          </span>
          <span>{translate(getEnrollmentLabelKey(enrollment.status))}</span>
        </Link>
        <LeaderboardLink huntId={hunt.id} />
      </div>
    );
  }

  // eslint-disable-next-line one-var
  const canPlay =
    playMode === "solo" ||
    // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
    (playMode === "team" && teams.length > 0 && teamIri !== "");

  return (
    <div className="hunt-play">
      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}

      <label htmlFor="hunt-play-mode" className="hunt-play-label">
        {translate("hunt.play.modeLabel")}
      </label>
      <select
        id="hunt-play-mode"
        className="input hunt-play-select"
        value={playMode}
        onChange={(event) => {
          handleModeChange(event.target.value as PlayMode);
        }}
      >
        <option value="solo">{translate("hunt.play.modeSolo")}</option>
        <option value="team">{translate("hunt.play.modeTeam")}</option>
      </select>

      {playMode === "team" && (
        <div className="hunt-play-team-section">
          {teams.length > 0 && (
            <>
              <label htmlFor="hunt-play-team" className="hunt-play-label">
                {translate("hunt.play.chooseTeam")}
              </label>
              <select
                id="hunt-play-team"
                className="input hunt-play-select"
                value={teamIri}
                onChange={(event) => {
                  setTeamIri(event.target.value);
                }}
              >
                {teams.map((team) => (
                  <option key={team["@id"]} value={team["@id"]}>
                    {team.name}
                  </option>
                ))}
              </select>
            </>
          )}

          <Link
            href={`~${ROUTES.TEAMS}/new`}
            className="btn-app-secondary mt-3"
          >
            <span className="btn-icon-wrapper">
              <i className="bi bi-plus-circle" aria-hidden="true"></i>
            </span>
            <span>{translate("hunt.play.createTeam")}</span>
          </Link>
        </div>
      )}

      {canPlay && (
        <button
          type="button"
          className="btn-app-primary"
          onClick={play}
          disabled={isLoading}
        >
          <span className="btn-icon-wrapper">
            {isLoading ? (
              <Loader isSmall />
            ) : (
              <i className="bi bi-play-circle-fill" aria-hidden="true"></i>
            )}
          </span>
          <span>
            {translate(isLoading ? "common.loading" : "hunt.play.play")}
          </span>
        </button>
      )}

      <LeaderboardLink huntId={hunt.id} />
    </div>
  );
}
