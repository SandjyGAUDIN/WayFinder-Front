import { Link } from "wouter";
import JoinByCodeForm from "../components/JoinByCodeForm.tsx";
import Stylesheet from "../components/Stylesheet.tsx";
import { ROUTES } from "../config.ts";
import { useAuth } from "../contexts/AuthContext.ts";
import { useLanguage } from "../contexts/LanguageContext.ts";

function WelcomePageView() {
  const { translate } = useLanguage(),
    { user } = useAuth();

  return (
    <div className="welcomepageview">
      <Stylesheet href="/css/WelcomePageView.css" />
      <div className="welcome-container">
        <div className="welcome-container-icon">
          <img
            className="welcome-container-icon"
            src="/icons/app-icon.png"
            alt={translate("app.iconAlt")}
          />
        </div>

        <div className="welcome-container-text">
          <h1>{translate("welcome.title")}</h1>
          <p>{translate("welcome.subtitle")}</p>
        </div>

        <div className="home-divider"></div>

        {user ? (
          <>
            <JoinByCodeForm />

            <div className="button-container welcome-shortcuts">
              <Link to={ROUTES.TEAMS} className="btn-app-secondary">
                <div className="btn-icon-wrapper">
                  <i className="bi bi-people-fill" aria-hidden="true"></i>
                </div>
                <span>{translate("teams.myTeams")}</span>
              </Link>

              <Link to={ROUTES.NOTIFICATIONS} className="btn-app-secondary">
                <div className="btn-icon-wrapper">
                  <i className="bi bi-bell-fill" aria-hidden="true"></i>
                </div>
                <span>{translate("notifications.mine")}</span>
              </Link>
            </div>
          </>
        ) : (
          <div className="button-container">
            <Link to={ROUTES.LOGIN} className="btn-app-primary">
              <div className="btn-icon-wrapper">
                <img
                  className="btn-action-icon"
                  src="/icons/enter.png"
                  alt={translate("welcome.login")}
                />
              </div>
              <span>{translate("welcome.login")}</span>
            </Link>

            <Link to={ROUTES.REGISTER} className="btn-app-secondary">
              <div className="btn-icon-wrapper">
                <img
                  className="btn-action-icon"
                  src="/icons/add-user.png"
                  alt={translate("welcome.registerAlt")}
                />
              </div>
              <span>{translate("welcome.register")}</span>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

export default WelcomePageView;
