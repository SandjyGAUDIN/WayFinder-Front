import type {
  Enrollment,
  EnrollmentsCollection,
} from "../../types/Enrollment.ts";
import type {
  CreatorTeam,
  Team,
  TeamFilter,
  TeamsCollection,
} from "../../types/Team.ts";
import { CONFIG } from "../config.ts";
import { translate } from "../i18n/index.ts";
import { getAuthHeaders, getErrorMessage } from "./api.ts";

interface UserTeamsCollection {
  member: CreatorTeam[];
}

/**
 * @param userId The User identifier
 * @returns Promise<CreatorTeam[]>
 */
export async function getUserParticipantTeams(
  userId: number,
): Promise<CreatorTeam[]> {
  const response = await fetch(`${CONFIG.USERS}/${userId.toString()}/teams`, {
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    throw new Error(translate("teams.loadError"));
  }

  return ((await response.json()) as UserTeamsCollection).member.filter(
    (team: CreatorTeam) => team.role === "participant",
  );
}

/**
 * Returns a paginated Collection of Team[]
 * @param page The page number (starts at 1)
 * @param filter "leader" for the teams led by the connected user, "member" for the teams joined without leading them, "all" for both
 * @param search Optional search on the team name or the leader username
 * @returns Promise<TeamsCollection>
 */
export async function getTeams(
  page = 1,
  filter: TeamFilter = "all",
  search = "",
): Promise<TeamsCollection> {
  const params = new URLSearchParams({
      page: page.toString(),
      ...(filter === "all" ? {} : { filter }),
      ...(search ? { query: search } : {}),
    }),
    response = await fetch(`${CONFIG.TEAMS}?${params.toString()}`, {
      headers: { ...getAuthHeaders(), Accept: "application/ld+json" },
    });

  if (response.status === 401) {
    throw new Error("Vous devez être connecté pour voir les équipes.");
  }

  if (!response.ok) {
    throw new Error(
      await getErrorMessage(
        response,
        "Une erreur est survenue. Veuillez réessayer plus tard.",
      ),
    );
  }

  return (await response.json()) as TeamsCollection;
}

/**
 * @param collection The collection returned by getTeams
 * @returns The last page number (1 if there is no pagination)
 */
export function getTeamsLastPage(collection: TeamsCollection): number {
  const last = collection.view?.last;

  if (!last) {
    return 1;
  }

  return Number(new URL(last, CONFIG.BASE_URL).searchParams.get("page")) || 1;
}

/**
 * @param name The team name
 * @param banner Optional banner, as a data URI
 * @returns Promise<Team>
 */
export async function createTeam(
  name: string,
  banner: string | null = null,
): Promise<Team> {
  const response = await fetch(CONFIG.TEAMS, {
    body: JSON.stringify(banner ? { banner, name } : { name }),
    headers: { ...getAuthHeaders(), Accept: "application/ld+json" },
    method: "POST",
  });

  if (response.status === 401) {
    throw new Error("Vous devez être connecté pour créer une équipe.");
  }

  if (!response.ok) {
    throw new Error(
      await getErrorMessage(
        response,
        "Une erreur est survenue. Veuillez réessayer plus tard.",
      ),
    );
  }

  return (await response.json()) as Team;
}

/**
 * @param id The team identifier
 * @returns Promise<Team>
 */
export async function getTeamById(id: number): Promise<Team> {
  const response = await fetch(`${CONFIG.TEAMS}/${id.toString()}`, {
    headers: { ...getAuthHeaders(), Accept: "application/ld+json" },
  });

  if (response.status === 404) {
    throw new Error("Cette équipe n'existe pas.");
  }

  if (!response.ok) {
    throw new Error(
      await getErrorMessage(response, "Une erreur est survenue."),
    );
  }

  return (await response.json()) as Team;
}

/**
 * @param id The team identifier
 */
export async function deleteTeam(id: number): Promise<void> {
  const response = await fetch(`${CONFIG.TEAMS}/${id.toString()}`, {
    headers: getAuthHeaders(),
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error(
      await getErrorMessage(response, "Suppression de l'équipe impossible."),
    );
  }
}

export interface TeamChanges {
  banner?: string | null;
  name: string;
}

/**
 * @param id The team identifier
 * @param changes The new name and, optionally, the new banner
 * @returns Promise<Team>
 */
export async function updateTeam(
  id: number,
  changes: TeamChanges,
): Promise<Team> {
  const response = await fetch(`${CONFIG.TEAMS}/${id.toString()}`, {
    body: JSON.stringify(changes),
    headers: {
      ...getAuthHeaders("application/merge-patch+json"),
      Accept: "application/ld+json",
    },
    method: "PATCH",
  });

  if (!response.ok) {
    throw new Error(
      await getErrorMessage(response, "Modification de l'équipe impossible."),
    );
  }

  return (await response.json()) as Team;
}

/**
 * Returns the enrollments made by a team
 * @param teamId The team identifier
 * @returns Promise<Enrollment[]>
 */
export async function getTeamEnrollments(
  teamId: number,
): Promise<Enrollment[]> {
  const response = await fetch(
    `${CONFIG.TEAMS}/${teamId.toString()}/enrollments`,
    { headers: { ...getAuthHeaders(), Accept: "application/ld+json" } },
  );

  if (!response.ok) {
    throw new Error(
      await getErrorMessage(response, "Impossible de charger les parties."),
    );
  }

  return ((await response.json()) as EnrollmentsCollection).member;
}

/**
 * Fetches the team banner image with authentication headers and returns a temporary object URL.
 */
export async function getTeamBannerObjectUrl(
  teamId: number,
): Promise<string | null> {
  const token = localStorage.getItem("token"),
    headers: Record<string, string> = token
      ? { Authorization: `Bearer ${token}` }
      : {},
    response = await fetch(`${CONFIG.TEAMS}/${teamId.toString()}/banner`, {
      headers,
    });

  if (!response.ok) {
    return null;
  }

  return response
    .blob()
    .then((blob) => (blob.size === 0 ? null : URL.createObjectURL(blob)));
}
