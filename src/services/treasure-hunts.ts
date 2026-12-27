import type { CreatorTeam } from "../../types/Team.ts";
import type {
  TreasureHunt,
  TreasureHuntsCollection,
} from "../../types/TreasureHunt.ts";
import { CONFIG } from "../config.ts";
import { translate } from "../i18n/index.ts";
import { getAuthHeaders } from "./api.ts";

/**
 * Returns a Collection of TreasureHunt[]
 * @returns Promise<TreasureHuntsCollection>
 */
export async function getTreasureHunts(): Promise<TreasureHuntsCollection> {
  const headers: HeadersInit = { "Content-Type": "application/ld+json" },
    response = await fetch(`${CONFIG.TREASURE_HUNTS}?page=1`, { headers });

  if (!response.ok) {
    throw new Error(translate("errors.generic"));
  }

  return (await response.json()) as TreasureHuntsCollection;
}

/**
 * Returns the TreasureHunt by its identifier
 * @param id The hunt identifier
 * @return Promise<TreasureHunt>
 */
export async function getTreasureHuntById(id: number): Promise<TreasureHunt> {
  const headers: HeadersInit = { "Content-Type": "application/ld+json" },
    response = await fetch(`${CONFIG.TREASURE_HUNTS}/${id.toString()}`, {
      headers,
    });

  if (response.status === 404) {
    throw new Error(translate("hunt.notFound"));
  }

  if (!response.ok) {
    throw new Error(translate("errors.generic"));
  }

  // eslint-disable-next-line one-var
  const hunt = (await response.json()) as TreasureHunt;

  if (!hunt.published) {
    throw new Error(translate("hunt.notAvailable"));
  }

  return hunt;
}

/**
 * Returns the CreatorTeam by its identifier
 * @param id The team identifier
 * @return Promise<CreatorTeam>
 */
export async function getTeamByTreasureHunt(id: string): Promise<CreatorTeam> {
  const headers: HeadersInit = { "Content-Type": "application/ld+json" },
    response = await fetch(`${CONFIG.TREASURE_HUNTS}/${id}/team`, {
      headers,
    });

  if (response.status === 404) {
    throw new Error(translate("hunt.notFound"));
  }

  if (!response.ok) {
    throw new Error(translate("errors.generic"));
  }

  return (await response.json()) as CreatorTeam;
}

/**
 * Returns the published TreasureHunt matching an invitation code
 * @param code The invitation code
 * @return Promise<TreasureHunt>
 */
export async function getTreasureHuntByCode(
  code: string,
): Promise<TreasureHunt> {
  const response = await fetch(
    `${CONFIG.TREASURE_HUNTS}/code/${encodeURIComponent(code.trim())}`,
    { headers: getAuthHeaders() },
  );

  if (response.status === 404) {
    throw new Error(translate("hunt.notFoundByCode"));
  }

  if (!response.ok) {
    throw new Error(translate("errors.generic"));
  }

  return (await response.json()) as TreasureHunt;
}

/**
 * Returns the TreasureHunts matching a list of IRIs (the ones that cannot be read are skipped)
 * @param iris The hunts IRIs (e.g: /api/treasure_hunts/1)
 * @return Promise<TreasureHunt[]>
 */
export async function getTreasureHuntsByIris(
  iris: string[],
): Promise<TreasureHunt[]> {
  const results = await Promise.allSettled(
    iris.map(async (iri) => {
      const response = await fetch(new URL(iri, CONFIG.BASE_URL), {
        headers: { ...getAuthHeaders(), Accept: "application/ld+json" },
      });

      if (!response.ok) {
        throw new Error("Chasse inaccessible.");
      }

      return (await response.json()) as TreasureHunt;
    }),
  );

  return results.flatMap((result) =>
    result.status === "fulfilled" ? [result.value] : [],
  );
}

/**
 * Returns the published TreasureHunts of a team (members only)
 * @param teamId The team identifier
 * @return Promise<TreasureHunt[]>
 */
export async function getTeamTreasureHunts(
  teamId: number,
): Promise<TreasureHunt[]> {
  const response = await fetch(
    `${CONFIG.TEAMS}/${teamId.toString()}/treasure-hunts`,
    { headers: { ...getAuthHeaders(), Accept: "application/ld+json" } },
  );

  if (!response.ok) {
    throw new Error("Impossible de charger les chasses de l'équipe.");
  }

  return ((await response.json()) as TreasureHuntsCollection).member;
}
