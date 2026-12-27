import { type SyntheticEvent, useEffect, useState } from "react";
import { useLocation } from "wouter";
import type { Team } from "../../types/Team.ts";
import { ROUTES } from "../config.ts";
import { getTeamById, updateTeam } from "../services/teams.ts";
import { readAsDataUri } from "../utils/image.ts";
import { useImageField } from "./useImageField.ts";

const DEFAULT_ERROR = "Une erreur est survenue.";

export function useEditTeam(id: number) {
  const [team, setTeam] = useState<Team | null>(null),
    [name, setName] = useState(""),
    [isLoading, setIsLoading] = useState(true),
    [isSaving, setIsSaving] = useState(false),
    [error, setError] = useState<string | null>(null),
    [, setLocation] = useLocation(),
    banner = useImageField(),
    fail = (caught: unknown) => {
      setError(caught instanceof Error ? caught.message : DEFAULT_ERROR);
    };

  useEffect(() => {
    getTeamById(id)
      .then((loaded) => {
        setTeam(loaded);
        setName(loaded.name);
      })
      .catch(fail)
      .finally(() => {
        setIsLoading(false);
      });
  }, [id]);

  return {
    banner,
    error,
    handleSubmit: (event: SyntheticEvent) => {
      event.preventDefault();
      setIsSaving(true);
      setError(null);

      const changes = banner.file
        ? readAsDataUri(banner.file).then((data) => ({
            banner: data,
            name: name.trim(),
          }))
        : Promise.resolve(
            banner.isRemoved
              ? { banner: null, name: name.trim() }
              : { name: name.trim() },
          );

      changes
        .then((body) => updateTeam(id, body))
        .then(() => {
          setLocation(`${ROUTES.TEAMS}/${id.toString()}`);
        })
        .catch(fail)
        .finally(() => {
          setIsSaving(false);
        });
    },
    isLoading,
    isSaving,
    name,
    setName,
    team,
  };
}
