import { Link } from "wouter";
import { ROUTES } from "../config.ts";
import { useLanguage } from "../contexts/LanguageContext.ts";
import { useNotificationCount } from "../hooks/useNotificationCount.ts";

function NotificationMenuItem({ onClick }: { onClick: () => void }) {
  const { translate } = useLanguage(),
    count = useNotificationCount();

  return (
    <Link
      href={ROUTES.NOTIFICATIONS}
      className="user-menu-item"
      role="menuitem"
      onClick={onClick}
    >
      <i className="bi bi-bell-fill user-menu-icon"></i>
      {translate("userMenu.notifications")}
      {count > 0 && <span className="user-menu-count">{count}</span>}
    </Link>
  );
}

export default NotificationMenuItem;
