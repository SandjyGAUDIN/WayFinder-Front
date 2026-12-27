import type {
  UserSuggestion,
  UserSuggestionsCollection,
} from "../../types/Team.ts";
import { CONFIG } from "../config.ts";
import { ensureOk, getAuthHeaders } from "./api.ts";

export async function inviteMembers(
  teamId: number,
  usernames: string[],
): Promise<void> {
  const response = await fetch(
    `${CONFIG.TEAMS}/${teamId.toString()}/invitations`,
    {
      body: JSON.stringify({ usernames }),
      headers: getAuthHeaders(),
      method: "POST",
    },
  );

  await ensureOk(response, "Impossible d'envoyer les invitations.");
}

export async function searchInvitableUsers(
  search: string,
  teamId: number,
): Promise<UserSuggestion[]> {
  const params = new URLSearchParams({
      teamId: teamId.toString(),
      username: search,
    }),
    response = await fetch(`${CONFIG.USERS}?${params.toString()}`, {
      headers: { ...getAuthHeaders(), Accept: "application/ld+json" },
    });

  await ensureOk(response, "Recherche impossible.");

  return ((await response.json()) as UserSuggestionsCollection).member;
}

export async function promoteMember(
  teamId: number,
  userId: number,
): Promise<void> {
  const response = await fetch(`${CONFIG.TEAMS}/${teamId.toString()}/promote`, {
    body: JSON.stringify({ userId }),
    headers: getAuthHeaders(),
    method: "POST",
  });

  await ensureOk(response, "Impossible de changer de chef.");
}

export async function excludeMember(
  teamId: number,
  userId: number,
): Promise<void> {
  const response = await fetch(`${CONFIG.TEAMS}/${teamId.toString()}/exclude`, {
    body: JSON.stringify({ userId }),
    headers: getAuthHeaders(),
    method: "POST",
  });

  await ensureOk(response, "Impossible d'exclure ce membre.");
}

export async function leaveTeam(teamId: number): Promise<void> {
  const response = await fetch(`${CONFIG.TEAMS}/${teamId.toString()}/leave`, {
    headers: getAuthHeaders(),
    method: "POST",
  });

  await ensureOk(response, "Impossible de quitter l'équipe.");
}
