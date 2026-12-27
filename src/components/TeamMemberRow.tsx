import { useState } from "react";
import type { TeamMember } from "../../types/Team.ts";
import { useLanguage } from "../contexts/LanguageContext.ts";
import { getUserAvatar } from "../services/user.ts";

interface TeamMemberRowProps {
  canManage: boolean;
  isLeader: boolean;
  member: TeamMember;
  onExclude: (userId: number) => void;
  onPromote: (userId: number) => void;
}

type PendingAction = "exclude" | "promote" | null;

const CONFIRM_LABEL_KEYS = {
  exclude: "teams.exclude",
  promote: "teams.promote",
} as const;

function MemberAvatar({ member }: { member: TeamMember }) {
  const [hasFailed, setHasFailed] = useState(false);

  if (hasFailed) {
    return (
      <i
        className="bi bi-person-circle team-member-avatar-fallback"
        aria-hidden="true"
      ></i>
    );
  }

  return (
    <img
      alt=""
      className="team-member-avatar"
      onError={() => {
        setHasFailed(true);
      }}
      src={getUserAvatar(member.id.toString())}
    />
  );
}

function TeamMemberRow({
  canManage,
  isLeader,
  member,
  onExclude,
  onPromote,
}: TeamMemberRowProps) {
  const { translate } = useLanguage(),
    [pending, setPending] = useState<PendingAction>(null);

  return (
    <li className={`team-member${isLeader ? " team-member--leader" : ""}`}>
      <MemberAvatar member={member} />
      <span>@{member.username}</span>

      {isLeader && (
        <span className="team-badge team-badge--chief">
          {translate("teams.leader")}
        </span>
      )}

      {canManage && !isLeader && pending === null && (
        <span className="team-member-actions">
          <button
            aria-label={translate("teams.promoteMember", {
              username: member.username,
            })}
            onClick={() => {
              setPending("promote");
            }}
            title={translate("teams.promote")}
            type="button"
          >
            <i className="bi bi-star-fill" aria-hidden="true"></i>
          </button>
          <button
            aria-label={translate("teams.excludeMember", {
              username: member.username,
            })}
            onClick={() => {
              setPending("exclude");
            }}
            title={translate("teams.exclude")}
            type="button"
          >
            <i className="bi bi-person-x-fill" aria-hidden="true"></i>
          </button>
        </span>
      )}

      {pending !== null && (
        <span className="team-member-actions">
          <button
            className="team-member-confirm"
            onClick={() => {
              if (pending === "promote") {
                onPromote(member.id);
              } else {
                onExclude(member.id);
              }
              setPending(null);
            }}
            type="button"
          >
            {translate("teams.confirmAction", {
              action: translate(CONFIRM_LABEL_KEYS[pending]),
            })}
          </button>
          <button
            onClick={() => {
              setPending(null);
            }}
            type="button"
          >
            {translate("common.cancel")}
          </button>
        </span>
      )}
    </li>
  );
}

export default TeamMemberRow;
