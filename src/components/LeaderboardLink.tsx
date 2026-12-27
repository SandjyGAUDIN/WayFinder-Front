import { Link } from "wouter";
import { ROUTES } from "../config.ts";
import { useLanguage } from "../contexts/LanguageContext.ts";

interface LeaderboardLinkProps {
  huntId: number;
}

export default function LeaderboardLink({ huntId }: LeaderboardLinkProps) {
  const { translate } = useLanguage();

  return (
    <Link
      href={`~${ROUTES.HUNTS}/${huntId.toString()}${ROUTES.LEADERBOARD}`}
      className="btn-app-secondary"
    >
      <span className="btn-icon-wrapper">
        <i className="bi bi-trophy-fill" aria-hidden="true"></i>
      </span>
      <span>{translate("leaderboard.viewLink")}</span>
    </Link>
  );
}
