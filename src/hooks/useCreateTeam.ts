import { type SyntheticEvent, useState } from "react";
import { useLocation } from "wouter";
import { ROUTES } from "../config.ts";
import { createTeam } from "../services/teams.ts";
import { readAsDataUri } from "../utils/image.ts";
import { useImageField } from "./useImageField.ts";

const DEFAULT_ERROR = "Une erreur est survenue.";

export function useCreateTeam() {
  const [name, setName] = useState(""),
    [isLoading, setIsLoading] = useState(false),
    [error, setError] = useState<string | null>(null),
    [, setLocation] = useLocation(),
    banner = useImageField();

  return {
    banner,
    error,
    handleSubmit: (event: SyntheticEvent) => {
      event.preventDefault();
      setIsLoading(true);
      setError(null);

      (banner.file ? readAsDataUri(banner.file) : Promise.resolve(null))
        .then((data) => createTeam(name.trim(), data))
        .then(() => {
          setLocation(ROUTES.TEAMS);
        })
        .catch((caught: unknown) => {
          setError(caught instanceof Error ? caught.message : DEFAULT_ERROR);
        })
        .finally(() => {
          setIsLoading(false);
        });
    },
    isLoading,
    name,
    setName,
  };
}
