import type { ReactNode } from "react";
import { Link, useRoute } from "wouter";
import { ROUTES } from "../config.ts";
import { useAuth } from "../contexts/AuthContext.ts";
import { useLanguage } from "../contexts/LanguageContext.ts";
import GameExitButton from "./GameExitButton.tsx";
import UserMenu from "./UserMenu.tsx";

/**
 * Application header component
 */
function Header({ children }: { children: ReactNode }) {
  const { translate } = useLanguage(),
    { user } = useAuth(),
    [isPlaying, gameParams] = useRoute(`${ROUTES.GAME}/:id`);

  return (
    <header className="header">
      <div className="header-layout">
        {isPlaying ? (
          <GameExitButton enrollmentId={Number(gameParams.id)} />
        ) : (
          <Link
            to={ROUTES.HOME}
            className="header-element header-button"
            aria-label={translate("header.homeAria")}
          >
            <i className="bi bi-house-door-fill home__icon"></i>
          </Link>
        )}

        <div className="header-element">
          <h1 className="m-0 title-text-app">{children}</h1>
        </div>

        <div className="header-actions">
          <UserMenu user={user} />
        </div>
      </div>
    </header>
  );
}

export default Header;
