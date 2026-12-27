import type { Leaderboard } from "../../types/Leaderboard.ts";
import { CONFIG } from "../config.ts";
import { translate } from "../i18n/index.ts";
import { getAuthHeaders, getErrorMessage } from "./api.ts";

/**
 * Returns the leaderboard of a treasure hunt
 */
export default async function getLeaderboard(
  huntId: number,
): Promise<Leaderboard> {
  const url = `${CONFIG.TREASURE_HUNTS}/${huntId.toString()}/leaderboard`;
  let response = await fetch(url, { headers: getAuthHeaders() });

  if (response.status === 401) {
    response = await fetch(url, {
      headers: { "Content-Type": "application/ld+json" },
    });
  }

  if (response.status === 404) {
    throw new Error(translate("hunt.notAvailable"));
  }

  if (!response.ok) {
    throw new Error(
      await getErrorMessage(response, translate("errors.generic")),
    );
  }

  return (await response.json()) as Leaderboard;
}
