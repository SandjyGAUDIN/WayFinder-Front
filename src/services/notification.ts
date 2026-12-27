import type {
  Notification,
  NotificationAction,
  NotificationsCollection,
} from "../../types/Notification.ts";
import { CONFIG } from "../config.ts";
import { ensureOk, getAuthHeaders } from "./api.ts";

const ERROR = "Une erreur est survenue. Veuillez réessayer plus tard.";

export async function getNotifications(): Promise<Notification[]> {
  const response = await fetch(CONFIG.NOTIFICATIONS, {
    headers: { ...getAuthHeaders(), Accept: "application/ld+json" },
  });

  await ensureOk(response, "Impossible de charger vos notifications.");

  return ((await response.json()) as NotificationsCollection).member;
}

export async function respondToNotification(
  id: number,
  action: NotificationAction,
): Promise<void> {
  const response = await fetch(
    `${CONFIG.NOTIFICATIONS}/${id.toString()}/${action}`,
    { headers: getAuthHeaders(), method: "POST" },
  );

  await ensureOk(response, ERROR);
}

export async function deleteNotification(id: number): Promise<void> {
  const response = await fetch(`${CONFIG.NOTIFICATIONS}/${id.toString()}`, {
    headers: getAuthHeaders(),
    method: "DELETE",
  });

  await ensureOk(response, ERROR);
}

export async function deleteAllNotifications(): Promise<void> {
  const response = await fetch(`${CONFIG.NOTIFICATIONS}/delete-all`, {
    headers: getAuthHeaders(),
    method: "POST",
  });

  await ensureOk(response, ERROR);
}
