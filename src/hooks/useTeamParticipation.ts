import { useEffect, useState } from "react";
import type { Enrollment } from "../../types/Enrollment.ts";
import type { TreasureHunt } from "../../types/TreasureHunt.ts";
import { getTeamEnrollments } from "../services/teams.ts";
import { getTreasureHuntsByIris } from "../services/treasure-hunts.ts";

export interface Participation {
  enrollments: Enrollment[];
  hunt: TreasureHunt;
}

/**
 * Loads the hunts a team has played, grouped by hunt
 */
export function useTeamParticipations(teamId: number) {
  const [participations, setParticipations] = useState<Participation[]>([]),
    [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isCancelled = false;

    getTeamEnrollments(teamId)
      .then(async (enrollments) => {
        const iris = [...new Set(enrollments.map((item) => item.treasureHunt))],
          hunts = await getTreasureHuntsByIris(iris);

        return hunts.map((hunt) => ({
          enrollments: enrollments.filter(
            (item) => item.treasureHunt === hunt["@id"],
          ),
          hunt,
        }));
      })
      .then((loaded) => {
        if (!isCancelled) {
          setParticipations(loaded);
        }
      })
      .catch(() => {
        if (!isCancelled) {
          setParticipations([]);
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

  return { isLoading, participations };
}
