import { Link } from "wouter";
import type {
  Notification,
  NotificationAction,
} from "../../types/Notification.ts";
import { ROUTES } from "../config.ts";

interface NotificationItemProps {
  notification: Notification;
  onRemove: (id: number) => void;
  onRespond: (id: number, action: NotificationAction) => void;
}

const ANSWERABLE_TYPES = ["team_invitation", "team_join_request"];

function NotificationItem({
  notification,
  onRemove,
  onRespond,
}: NotificationItemProps) {
  const isAnswerable = ANSWERABLE_TYPES.includes(notification.type);

  return (
    <li className="notification-item">
      <div className="notification-header">
        <h2 className="notification-title">
          <i className="bi bi-people-fill" aria-hidden="true"></i>{" "}
          {notification.title}
        </h2>
        <button
          aria-label="Supprimer la notification"
          className="notification-delete"
          onClick={() => {
            onRemove(notification.id);
          }}
          type="button"
        >
          <i className="bi bi-trash3-fill" aria-hidden="true"></i>
        </button>
      </div>

      <p className="notification-description">{notification.description}</p>
      <p className="notification-date">
        {new Date(notification.date).toLocaleString("fr-FR")}
      </p>

      {notification.teamId !== null && !isAnswerable && (
        <Link
          className="notification-link"
          href={`${ROUTES.TEAMS}/${notification.teamId.toString()}`}
        >
          Voir l&apos;équipe
        </Link>
      )}

      {isAnswerable && (
        <div className="notification-actions">
          <button
            className="team-action team-action--invite"
            onClick={() => {
              onRespond(notification.id, "accept");
            }}
            type="button"
          >
            <i className="bi bi-check-circle-fill" aria-hidden="true"></i>
            Accepter
          </button>
          <button
            className="team-action team-action--delete"
            onClick={() => {
              onRespond(notification.id, "decline");
            }}
            type="button"
          >
            <i className="bi bi-slash-circle" aria-hidden="true"></i>
            Refuser
          </button>
        </div>
      )}
    </li>
  );
}

export default NotificationItem;
