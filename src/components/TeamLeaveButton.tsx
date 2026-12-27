import { useState } from "react";
import { useLanguage } from "../contexts/LanguageContext.ts";

interface TeamLeaveButtonProps {
  isLeader: boolean;
  onLeave: () => void;
}

function TeamLeaveButton({ isLeader, onLeave }: TeamLeaveButtonProps) {
  const { translate } = useLanguage(),
    [isConfirming, setIsConfirming] = useState(false);

  if (!isConfirming) {
    return (
      <button
        className="team-action team-action--edit"
        onClick={() => {
          setIsConfirming(true);
        }}
        type="button"
      >
        <i className="bi bi-box-arrow-right" aria-hidden="true"></i>
        {translate("teams.leave")}
      </button>
    );
  }

  return (
    <>
      <button
        className="team-action team-action--delete"
        onClick={onLeave}
        type="button"
      >
        {translate(
          isLeader ? "teams.confirmLeaveLeader" : "teams.confirmLeave",
        )}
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
  );
}

export default TeamLeaveButton;
