import { useCallback, useEffect, useState } from "react";
import { useRegisterSW } from "virtual:pwa-register/react";
import { isApiReachable } from "../services/api.ts";

export function usePWA() {
  const [networkError, setNetworkError] = useState(!navigator.onLine),
    {
      needRefresh: [needRefresh],
      updateServiceWorker,
    } = useRegisterSW(),
    checkNetwork = useCallback(async () => {
      const reachable = await isApiReachable();

      if (reachable) {
        if (networkError) {
          window.location.reload();
        }
        setNetworkError(false);
      } else {
        setNetworkError(true);
      }
    }, [networkError]);

  useEffect(() => {
    function handleNetworkChange() {
      checkNetwork().catch(() => {
        setNetworkError(true);
      });
    }

    window.addEventListener("online", handleNetworkChange);
    window.addEventListener("offline", handleNetworkChange);

    return () => {
      window.removeEventListener("online", handleNetworkChange);
      window.removeEventListener("offline", handleNetworkChange);
    };
  }, [checkNetwork]);

  function updateApp() {
    updateServiceWorker(true).catch(() => {
      window.location.reload();
    });
  }

  return {
    checkNetwork,
    needRefresh,
    networkError,
    updateApp,
  };
}
