import { Link, useParams } from "wouter";
import InviteUserPicker from "../components/InviteUserPicker.tsx";
import Stylesheet from "../components/Stylesheet.tsx";
import { ROUTES } from "../config.ts";
import { useLanguage } from "../contexts/LanguageContext.ts";
import { useInviteMembers } from "../hooks/useInviteMembers.ts";

function TeamInviteView() {
  const { id = "" } = useParams(),
    invite = useInviteMembers(Number(id)),
    { translate } = useLanguage(),
    names = invite.selected.map((user) => `@${user.username}`).join(", ");

  return (
    <>
      <Stylesheet href="/css/TeamView.css" />

      <div className="teamformview">
        <h1>{translate("teams.inviteTitle")}</h1>

        {invite.error && (
          <div className="alert alert-danger" role="alert">
            {invite.error}
          </div>
        )}

        <InviteUserPicker
          onRemove={invite.remove}
          onSearch={invite.setSearch}
          onSelect={invite.select}
          search={invite.search}
          selected={invite.selected}
          suggestions={invite.suggestions}
        />

        <p className="invite-hint">{translate("teams.inviteHint")}</p>

        {invite.isConfirming ? (
          <div className="invite-confirm" role="alert">
            <p>{translate("teams.inviteConfirm", { names })}</p>
            <button
              className="team-action team-action--invite"
              disabled={invite.isSending}
              onClick={invite.send}
              type="button"
            >
              {translate(
                invite.isSending
                  ? "teams.inviteSending"
                  : "teams.inviteConfirmButton",
              )}
            </button>
            <button
              className="team-action team-action--edit"
              onClick={invite.cancelConfirmation}
              type="button"
            >
              {translate("common.cancel")}
            </button>
          </div>
        ) : (
          <button
            className="btn-app-primary"
            disabled={invite.selected.length === 0}
            onClick={invite.startConfirmation}
            type="button"
          >
            <span>{translate("teams.inviteSubmit")}</span>
          </button>
        )}

        <Link className="btn-app-secondary" href={`${ROUTES.TEAMS}/${id}`}>
          <span>{translate("common.back")}</span>
        </Link>
      </div>
    </>
  );
}

export default TeamInviteView;
