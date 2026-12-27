import { useLocation } from "wouter";
import Loader from "../components/Loader.tsx";
import Stylesheet from "../components/Stylesheet.tsx";
import UserProfile from "../components/UserProfile.tsx";
import { ROUTES } from "../config.ts";
import { useAuth } from "../contexts/AuthContext.ts";
import { useLanguage } from "../contexts/LanguageContext.ts";

function UserProfileView() {
  const { error, isLoading, user } = useAuth(),
    { translate } = useLanguage(),
    [, setLocation] = useLocation();

  if (isLoading) {
    return <Loader label={translate("profile.loading")} />;
  }

  if (error || !user) {
    setLocation(ROUTES.HOME);
    return (
      <div style={{ color: "red" }}>
        {translate("common.errorPrefix", { error: error ?? "" })}
      </div>
    );
  }

  return (
    <>
      <Stylesheet href="/css/UserProfileView.css" />
      <UserProfile user={user} />
    </>
  );
}

export default UserProfileView;
