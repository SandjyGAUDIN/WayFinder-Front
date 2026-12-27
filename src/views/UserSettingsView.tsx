import { useEffect } from "react";
import { useLocation } from "wouter";
import Loader from "../components/Loader.tsx";
import Stylesheet from "../components/Stylesheet.tsx";
import UserSettings from "../components/UserSettings.tsx";
import { ROUTES } from "../config.ts";
import { useAuth } from "../contexts/AuthContext.ts";
import { useLanguage } from "../contexts/LanguageContext.ts";

function UserSettingsView() {
  const { isLoading, user } = useAuth(),
    { translate } = useLanguage(),
    [, setLocation] = useLocation();

  useEffect(() => {
    if (!isLoading && !user) {
      setLocation(ROUTES.LOGIN);
    }
  }, [isLoading, user]);

  if (isLoading || !user) {
    return <Loader label={translate("settings.loading")} />;
  }

  return (
    <div className="settingsview">
      <Stylesheet href="/css/UserSettingsView.css" />
      <UserSettings user={user} />
    </div>
  );
}

export default UserSettingsView;
