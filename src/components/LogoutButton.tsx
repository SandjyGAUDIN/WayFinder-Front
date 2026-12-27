import { useLanguage } from "../contexts/LanguageContext.ts";
import { useLogout } from "../hooks/useLogout.ts";

export default function LogoutButton() {
  const handleLogout = useLogout(),
    { translate } = useLanguage();

  return (
    <button
      type="button"
      className="btn-app-secondary btn-logout"
      onClick={handleLogout}
    >
      <div className="btn-icon-wrapper">
        <i className="bi bi-box-arrow-right btn-action-icon"></i>
      </div>
      <p className="btn-text">{translate("profile.logout")}</p>
    </button>
  );
}
