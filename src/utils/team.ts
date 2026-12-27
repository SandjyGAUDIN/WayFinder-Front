import type { Team } from "../../types/Team.ts";
import { CONFIG } from "../config.ts";

export const MAX_TEAM_USERS = 10;

export function getLeaderId(leader: Team["leader"]): number | null {
  if (typeof leader === "object") {
    return leader.id;
  }

  const id = Number(leader.split("/").pop());

  return Number.isNaN(id) ? null : id;
}

export function getTeamBannerUrl(teamId: number, version = 0): string {
  const url = `${CONFIG.TEAMS}/${teamId.toString()}/banner`;

  return version ? `${url}?v=${version.toString()}` : url;
}
