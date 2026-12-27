import { useState } from "react";
import { Link } from "wouter";
import type { Team } from "../../types/Team.ts";
import { ROUTES } from "../config.ts";
import { useLanguage } from "../contexts/LanguageContext.ts";
import { useTeamBanner } from "../hooks/useTeamBanner.ts";
import TeamLeaveButton from "./TeamLeaveButton.tsx";

interface TeamHeroProps {
  isMember: boolean;
  isOwner: boolean;
  onDelete: () => void;
  onLeave: () => void;
  team: Team;
}

function TeamHero({
  isMember,
  isOwner,
  onDelete,
  onLeave,
  team,
}: TeamHeroProps) {
  const { translate } = useLanguage(),
    bannerUrl = useTeamBanner(team.id, team.hasBanner),
    [isConfirming, setIsConfirming] = useState(false);

  return (
    <header className="team-hero">
      {bannerUrl && <img alt="" className="team-hero-image" src={bannerUrl} />}
      <h1 className="team-hero-title">{team.name}</h1>

      {isOwner && (
        <div className="team-hero-actions">
          <Link
            className="team-action team-action--invite"
            href={`${ROUTES.TEAMS}/${team.id.toString()}/invite`}
          >
            <i className="bi bi-person-plus-fill" aria-hidden="true"></i>
            {translate("teams.invite")}
          </Link>

          <Link
            className="team-action team-action--edit"
            href={`${ROUTES.TEAMS}/${team.id.toString()}/edit`}
          >
            <i className="bi bi-pencil-square" aria-hidden="true"></i>
            {translate("teams.edit")}
          </Link>

          {isConfirming ? (
            <>
              <button
                className="team-action team-action--delete"
                onClick={onDelete}
                type="button"
              >
                {translate("teams.confirmDelete")}
              </button>
              <button
                className="team-action team-action--edit"
                onClick={() => {
                  setIsConfirming(false);
                }}
                type="button"
              >
                {translate("common.cancel")}
              </button>
            </>
          ) : (
            <button
              className="team-action team-action--delete"
              onClick={() => {
                setIsConfirming(true);
              }}
              type="button"
            >
              <i className="bi bi-trash3-fill" aria-hidden="true"></i>
              {translate("teams.deleteTeam")}
            </button>
          )}
        </div>
      )}

      {isMember && (
        <div className="team-hero-actions">
          <TeamLeaveButton isLeader={isOwner} onLeave={onLeave} />
        </div>
      )}
    </header>
  );
}

export default TeamHero;
