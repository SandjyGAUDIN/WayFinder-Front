import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import type { Team } from "../../types/Team.ts";
import { ROUTES } from "../config.ts";
import {
  excludeMember,
  leaveTeam,
  promoteMember,
} from "../services/team-members.ts";
import { deleteTeam, getTeamById } from "../services/teams.ts";

const DEFAULT_ERROR = "Une erreur est survenue.";

export function useTeam(id: number) {
  const [team, setTeam] = useState<Team | null>(null),
    [isLoading, setIsLoading] = useState(true),
    [error, setError] = useState<string | null>(null),
    [version, setVersion] = useState(0),
    [, setLocation] = useLocation(),
    fail = (caught: unknown) => {
      setError(caught instanceof Error ? caught.message : DEFAULT_ERROR);
    },
    act = (action: () => Promise<void>) => {
      setError(null);
      action()
        .then(() => {
          setVersion((current) => current + 1);
        })
        .catch(fail);
    };

  useEffect(() => {
    let isCancelled = false;

    getTeamById(id)
      .then((loaded) => {
        if (!isCancelled) {
          setTeam(loaded);
        }
      })
      .catch((caught: unknown) => {
        if (!isCancelled) {
          fail(caught);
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
  }, [id, version]);

  return {
    error,
    exclude: (userId: number) => {
      act(() => excludeMember(id, userId));
    },
    isLoading,
    leave: () => {
      setError(null);
      leaveTeam(id)
        .then(() => {
          setLocation(ROUTES.TEAMS);
        })
        .catch(fail);
    },
    promote: (userId: number) => {
      act(() => promoteMember(id, userId));
    },
    remove: () => {
      deleteTeam(id)
        .then(() => {
          setLocation(ROUTES.TEAMS);
        })
        .catch(fail);
    },
    team,
  };
}
