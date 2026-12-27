import { useState } from "react";
import { translate } from "../i18n/index.ts";

export interface Coordinates {
  accuracy: number;
  latitude: number;
  longitude: number;
}

export function useGeolocation(onLocated: (coordinates: Coordinates) => void) {
  const [isLocating, setIsLocating] = useState(false),
    [error, setError] = useState<string | null>(null);

  function locate() {
    setError(null);
    setIsLocating(true);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setIsLocating(false);
        onLocated({
          accuracy: position.coords.accuracy,
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });
      },
      (err) => {
        setIsLocating(false);
        setError(
          translate(
            err.code === err.PERMISSION_DENIED
              ? "riddle.gps.errorDenied"
              : "riddle.gps.errorGeneric",
          ),
        );
      },
      { enableHighAccuracy: true },
    );
  }

  return { error, isLocating, locate };
}
