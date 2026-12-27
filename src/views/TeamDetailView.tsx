import { useParams } from "wouter";
import Loader from "../components/Loader.tsx";
import Stylesheet from "../components/Stylesheet.tsx";
import TeamHero from "../components/TeamHero.tsx";
import TeamHunts from "../components/TeamHunts.tsx";
import TeamMembers from "../components/TeamMembers.tsx";
import TeamParticipations from "../components/TeamParticipation.tsx";
import { useAuth } from "../contexts/AuthContext.ts";
import { useLanguage } from "../contexts/LanguageContext.ts";
import { useTeam } from "../hooks/useTeam.ts";
import { getLeaderId } from "../utils/team.ts";

function TeamDetailView() {
  const { id } = useParams(),
    { error, exclude, isLoading, leave, promote, remove, team } = useTeam(
      Number(id),
    ),
    { user } = useAuth(),
    { translate } = useLanguage(),
    userId = user?.id ?? 0,
    isOwner = team !== null && getLeaderId(team.leader) === userId,
    isMember = team?.users.some((member) => member.id === userId) ?? false;

  if (isLoading) {
    return <Loader label={translate("teams.loading")} />;
  }

  if (!team) {
    return (
      <div className="alert alert-danger" role="alert">
        {error ?? translate("teams.notFound")}
      </div>
    );
  }

  return (
    <>
      <Stylesheet href="/css/TreasureHuntsView.css" />
      <Stylesheet href="/css/TeamView.css" />

      <div className="teamdetailview">
        <TeamHero
          isMember={isMember}
          isOwner={isOwner}
          onDelete={remove}
          onLeave={leave}
          team={team}
        />

        {error && (
          <div className="alert alert-danger team-alert" role="alert">
            {error}
          </div>
        )}

        <div className="team-columns">
          {team.role === "creator" ? (
            <TeamHunts teamId={team.id} />
          ) : (
            <TeamParticipations teamId={team.id} />
          )}
          <TeamMembers
            canManage={isOwner}
            onExclude={exclude}
            onPromote={promote}
            team={team}
          />
        </div>
      </div>
    </>
  );
}

export default TeamDetailView;
