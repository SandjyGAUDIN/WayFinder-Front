import type { Team } from "../../types/Team.ts";
import { useLanguage } from "../contexts/LanguageContext.ts";
import { getLeaderId, MAX_TEAM_USERS } from "../utils/team.ts";
import TeamMemberRow from "./TeamMemberRow.tsx";

interface TeamMembersProps {
  canManage: boolean;
  onExclude: (userId: number) => void;
  onPromote: (userId: number) => void;
  team: Team;
}

function TeamMembers({
  canManage,
  onExclude,
  onPromote,
  team,
}: TeamMembersProps) {
  const { translate } = useLanguage(),
    leaderId = getLeaderId(team.leader);

  return (
    <section className="team-panel">
      <h2 className="team-panel-title">
        <i className="bi bi-people-fill" aria-hidden="true"></i>{" "}
        {translate("teams.members")}
      </h2>
      <p className="team-members-count">
        {team.users.length} / {MAX_TEAM_USERS}
      </p>
      <progress max={MAX_TEAM_USERS} value={team.users.length} />

      <ul className="team-members-list">
        {team.users.map((member) => (
          <TeamMemberRow
            canManage={canManage}
            isLeader={leaderId === member.id}
            key={member.id}
            member={member}
            onExclude={onExclude}
            onPromote={onPromote}
          />
        ))}
      </ul>
    </section>
  );
}

export default TeamMembers;
