import { useEffect, useState } from "react";
import { getNotifications } from "../services/notification.ts";

export function useNotificationCount() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    getNotifications()
      .then((loaded) => {
        setCount(loaded.length);
      })
      .catch(() => {
        setCount(0);
      });
  }, []);

  return count;
}
