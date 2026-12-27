import { useEffect, useState } from "react";
import type { TreasureHunt } from "../../types/TreasureHunt.ts";
import { getTeamTreasureHunts } from "../services/treasure-hunts.ts";

export function useTeamHunts(teamId: number) {
  const [hunts, setHunts] = useState<TreasureHunt[]>([]),
    [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isCancelled = false;

    getTeamTreasureHunts(teamId)
      .then((loaded) => {
        if (!isCancelled) {
          setHunts(loaded);
        }
      })
      .catch(() => {
        if (!isCancelled) {
          setHunts([]);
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
  }, [teamId]);

  return { hunts, isLoading };
}
