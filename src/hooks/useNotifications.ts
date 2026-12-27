import { useEffect, useState } from "react";
import type {
  Notification,
  NotificationAction,
} from "../../types/Notification.ts";
import {
  deleteAllNotifications,
  deleteNotification,
  getNotifications,
  respondToNotification,
} from "../services/notification.ts";

const SUCCESS_MESSAGES: Record<NotificationAction, string> = {
  accept: "Invitation acceptée.",
  decline: "Invitation refusée.",
};

export function useNotifications() {
  const [notifications, setNotifications] = useState<Notification[]>([]),
    [isLoading, setIsLoading] = useState(true),
    [error, setError] = useState<string | null>(null),
    [success, setSuccess] = useState<string | null>(null),
    [version, setVersion] = useState(0),
    act = (action: () => Promise<void>, message: string) => {
      setError(null);
      setSuccess(null);
      action()
        .then(() => {
          setSuccess(message);
        })
        .catch((caught: unknown) => {
          setError(
            caught instanceof Error
              ? caught.message
              : "Une erreur est survenue.",
          );
        })
        .finally(() => {
          setVersion((current) => current + 1);
        });
    };

  useEffect(() => {
    let isCancelled = false;

    getNotifications()
      .then((loaded) => {
        if (!isCancelled) {
          setNotifications(loaded);
        }
      })
      .catch((caught: unknown) => {
        if (!isCancelled) {
          setError(
            caught instanceof Error
              ? caught.message
              : "Une erreur est survenue.",
          );
        }
      })
      .finally(() => {
        if (!isCancelled) {
          setIsLoading(false);
        }
      });

    return () => {
      isCancelled = true;
    };
  }, [version]);

  return {
    clearAll: () => {
      act(
        deleteAllNotifications,
        "Toutes les notifications ont été supprimées.",
      );
    },
    error,
    isLoading,
    notifications,
    remove: (id: number) => {
      act(() => deleteNotification(id), "Notification supprimée.");
    },
    respond: (id: number, action: NotificationAction) => {
      act(() => respondToNotification(id, action), SUCCESS_MESSAGES[action]);
    },
    success,
  };
}
