import { useEffect } from "react";
import { Link, useLocation } from "wouter";
import FormField from "../components/FormField.tsx";
import ImageField from "../components/ImageField.tsx";
import Loader from "../components/Loader.tsx";
import Stylesheet from "../components/Stylesheet.tsx";
import { ROUTES } from "../config.ts";
import { useAuth } from "../contexts/AuthContext.ts";
import { useLanguage } from "../contexts/LanguageContext.ts";
import { useCreateTeam } from "../hooks/useCreateTeam.ts";

function TeamCreateView() {
  const { banner, error, handleSubmit, isLoading, name, setName } =
      useCreateTeam(),
    { isLoading: isAuthLoading, user } = useAuth(),
    { translate } = useLanguage(),
    [, setLocation] = useLocation();

  useEffect(() => {
    if (!isAuthLoading && !user) {
      setLocation(ROUTES.LOGIN);
    }
  }, [isAuthLoading, user]);

  return (
    <>
      <Stylesheet href="/css/UserSettingsView.css" />
      <Stylesheet href="/css/TeamView.css" />

      <div className="teamformview">
        <h1>{translate("teams.createTitle")}</h1>

        <form className="team-form" onSubmit={handleSubmit}>
          {error && (
            <div className="alert alert-danger" role="alert">
              {error}
            </div>
          )}

          <FormField
            id="name"
            label={translate("teams.nameLabel")}
            name="name"
            onChange={(event) => {
              setName(event.target.value);
            }}
            placeholder={translate("teams.namePlaceholder")}
            type="text"
            value={name}
          />

          <ImageField
            currentUrl={null}
            field={banner}
            id="banner"
            kind="banner"
            label={translate("teams.bannerOptional")}
          />

          <button
            className="btn-app-primary"
            disabled={isLoading}
            type="submit"
          >
            <span className="btn-icon-wrapper">
              {isLoading ? (
                <Loader isSmall />
              ) : (
                <img
                  alt={translate("teams.createSubmit")}
                  className="btn-action-icon"
                  src="/icons/check.png"
                />
              )}
            </span>
            <span>
              {translate(isLoading ? "teams.creating" : "teams.createSubmit")}
            </span>
          </button>

          <Link className="btn-app-secondary" href={ROUTES.TEAMS}>
            <span>{translate("common.cancel")}</span>
          </Link>
        </form>
      </div>
    </>
  );
}

export default TeamCreateView;
