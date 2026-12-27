import { Link } from "wouter";
import type { Team, TeamRole } from "../../types/Team.ts";
import { ROUTES } from "../config.ts";
import { useLanguage } from "../contexts/LanguageContext.ts";
import { useTeamBanner } from "../hooks/useTeamBanner.ts";
import { getLeaderId, MAX_TEAM_USERS } from "../utils/team.ts";

const ROLE_LABEL_KEYS = {
  creator: "teams.filterCreator",
  participant: "teams.filterPlayer",
} as const satisfies Record<TeamRole, string>;

interface TeamCardProps {
  currentUserId?: number;
  team: Team;
}

function TeamCard({ currentUserId, team }: TeamCardProps) {
  const { translate } = useLanguage(),
    bannerUrl = useTeamBanner(team.id, team.hasBanner),
    leaderName =
      typeof team.leader === "object" ? `@${team.leader.username}` : null,
    isOwnTeam =
      typeof currentUserId === "number" &&
      getLeaderId(team.leader) === currentUserId;

  return (
    <Link
      className="team-card-link"
      href={`${ROUTES.TEAMS}/${team.id.toString()}`}
    >
      <article className="team-card">
        <div className="team-card-banner">
          {bannerUrl ? (
            <img
              alt=""
              className="team-card-banner-image"
              loading="lazy"
              src={bannerUrl}
            />
          ) : (
            <span>{team.name.charAt(0).toUpperCase()}</span>
          )}
        </div>

        <div className="team-card-body">
          <h3 className="team-card-title">{team.name}</h3>
          <p className="team-card-owner">
            {translate("teams.owner", {
              username: leaderName ?? translate("teams.noLeader"),
            })}
          </p>

          <div className="team-card-badges">
            <span className={`team-badge team-badge--${team.role}`}>
              {translate(ROLE_LABEL_KEYS[team.role])}
            </span>
            <span className="team-badge team-badge--count">
              {team.users.length}/{MAX_TEAM_USERS}
            </span>
            {isOwnTeam && (
              <span className="team-badge team-badge--own">
                {translate("teams.yourTeam")}
              </span>
            )}
          </div>
        </div>
      </article>
    </Link>
  );
}

export default TeamCard;
