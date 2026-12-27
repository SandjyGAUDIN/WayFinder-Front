import { Link, useParams } from "wouter";
import FormField from "../components/FormField.tsx";
import ImageField from "../components/ImageField.tsx";
import Loader from "../components/Loader.tsx";
import Stylesheet from "../components/Stylesheet.tsx";
import { ROUTES } from "../config.ts";
import { useLanguage } from "../contexts/LanguageContext.ts";
import { useEditTeam } from "../hooks/useEditTeam.ts";
import { getTeamBannerUrl } from "../utils/team.ts";

function TeamEditView() {
  const { id } = useParams(),
    { banner, error, handleSubmit, isLoading, isSaving, name, setName, team } =
      useEditTeam(Number(id)),
    { translate } = useLanguage();

  if (isLoading) {
    return <Loader label={translate("teams.loading")} />;
  }

  return (
    <>
      <Stylesheet href="/css/UserSettingsView.css" />
      <Stylesheet href="/css/TeamView.css" />

      <div className="teamformview">
        <h1>{translate("teams.editTitle")}</h1>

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
            placeholder={translate("teams.nameLabel")}
            type="text"
            value={name}
          />

          <ImageField
            currentUrl={
              team?.hasBanner ? getTeamBannerUrl(Number(id), Date.now()) : null
            }
            field={banner}
            id="banner"
            kind="banner"
            label={translate("settings.banner")}
          />

          <button className="btn-app-primary" disabled={isSaving} type="submit">
            <span className="btn-icon-wrapper">
              {isSaving ? (
                <Loader isSmall />
              ) : (
                <img
                  alt={translate("teams.save")}
                  className="btn-action-icon"
                  src="/icons/check.png"
                />
              )}
            </span>
            <span>{translate(isSaving ? "common.saving" : "teams.save")}</span>
          </button>

          <Link
            className="btn-app-secondary"
            href={`${ROUTES.TEAMS}/${Number(id).toString()}`}
          >
            <span>{translate("common.cancel")}</span>
          </Link>
        </form>
      </div>
    </>
  );
}

export default TeamEditView;
