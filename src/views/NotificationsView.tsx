import { useEffect } from "react";
import { useLocation } from "wouter";
import Loader from "../components/Loader.tsx";
import NotificationItem from "../components/NotificationItem.tsx";
import Stylesheet from "../components/Stylesheet.tsx";
import { ROUTES } from "../config.ts";
import { useAuth } from "../contexts/AuthContext.ts";
import { useLanguage } from "../contexts/LanguageContext.ts";
import { useNotifications } from "../hooks/useNotifications.ts";

function NotificationsView() {
  const { isLoading: isAuthLoading, user } = useAuth(),
    { translate } = useLanguage(),
    [, setLocation] = useLocation(),
    { clearAll, error, isLoading, notifications, remove, respond, success } =
      useNotifications();

  useEffect(() => {
    if (!isAuthLoading && !user) {
      setLocation(ROUTES.LOGIN);
    }
  }, [isAuthLoading, user]);

  return (
    <>
      <Stylesheet href="/css/TeamView.css" />
      <Stylesheet href="/css/NotificationsView.css" />

      <div className="notificationsview">
        <div className="notifications-header">
          <h1>{translate("notifications.title")}</h1>
          {notifications.length > 0 && (
            <button
              className="team-action team-action--delete"
              onClick={clearAll}
              type="button"
            >
              <i className="bi bi-trash3-fill" aria-hidden="true"></i>
              {translate("notifications.clearAll")}
            </button>
          )}
        </div>

        {error && (
          <div className="alert alert-danger" role="alert">
            {error}
          </div>
        )}

        {success && (
          <div className="alert alert-success" role="status">
            {success}
          </div>
        )}

        {isLoading && <Loader label={translate("notifications.loading")} />}

        {!isLoading && notifications.length === 0 && (
          <p className="notifications-empty">
            {translate("notifications.empty")}
          </p>
        )}

        <ul className="notifications-list">
          {notifications.map((notification) => (
            <NotificationItem
              key={notification.id}
              notification={notification}
              onRemove={remove}
              onRespond={respond}
            />
          ))}
        </ul>
      </div>
    </>
  );
}

export default NotificationsView;
