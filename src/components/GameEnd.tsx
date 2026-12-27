import { Link } from "wouter";
import type { GameState } from "../../types/Game.ts";
import { ROUTES } from "../config.ts";
import { useLanguage } from "../contexts/LanguageContext.ts";
import { formatRank, formatRemainingTime } from "../utils/riddle.ts";
import LeaderboardLink from "./LeaderboardLink.tsx";
import ReviewForm from "./ReviewForm.tsx";

interface GameEndProps {
  enrollmentId: number;
  game: GameState;
}

interface GameEndStatProps {
  icon: string;
  label: string;
  value: string;
  wide?: boolean;
}

function GameEndStat({ icon, label, value, wide = false }: GameEndStatProps) {
  return (
    <div className={`riddle-stat${wide ? " riddle-stat--wide" : ""}`}>
      <i className={`bi ${icon} riddle-stat__icon`} aria-hidden="true"></i>
      <div>
        <span className="riddle-stat__label">{label}</span>
        <span className="riddle-stat__value">{value}</span>
      </div>
    </div>
  );
}

export default function GameEnd({ enrollmentId, game }: GameEndProps) {
  const { locale, translate } = useLanguage(),
    isSuccess = !game.timedOut;

  return (
    <section className="game-end" aria-labelledby="game-end-title">
      <div
        className={`game-end-badge ${isSuccess ? "game-end-badge-success" : "game-end-badge-failure"}`}
        aria-hidden="true"
      >
        <i className={isSuccess ? "bi bi-check-lg" : "bi bi-x-lg"}></i>
      </div>

      <h1 id="game-end-title" className="game-end-title">
        {translate(
          isSuccess ? "game.end.successTitle" : "game.end.failureTitle",
        )}
      </h1>
      <p className="game-end-text">
        {translate(
          isSuccess ? "game.end.successMessage" : "game.end.failureMessage",
        )}
      </p>

      <div className="riddle-stats game-end-stats">
        {isSuccess && (
          <GameEndStat
            icon="bi-clock-fill"
            label={translate("game.stats.remainingTime")}
            value={formatRemainingTime(game.remainingTime, locale)}
            wide
          />
        )}
        <GameEndStat
          icon="bi-star-fill"
          label={
            game.teamName
              ? translate("game.end.teamScore", { teamName: game.teamName })
              : translate("game.stats.score")
          }
          value={game.score.toString()}
          wide={!isSuccess}
        />
        <GameEndStat
          icon="bi-trophy-fill"
          label={translate("game.stats.rank")}
          value={formatRank(game.rank, locale)}
          wide={!isSuccess}
        />
      </div>

      <div className="game-end-note">
        <h2>{translate("game.end.noteTitle")}</h2>
        <p>{translate("game.end.noteText")}</p>
      </div>

      <ReviewForm enrollmentId={enrollmentId} />

      <div className="game-end-actions">
        <LeaderboardLink huntId={game.treasureHuntId} />
        <Link href={ROUTES.HOME} className="btn-app-primary">
          <span className="btn-icon-wrapper">
            <img
              src="/icons/home_white.png"
              className="btn-action-icon"
              alt=""
            />
          </span>
          <span>{translate("common.backHome")}</span>
        </Link>
      </div>
    </section>
  );
}
