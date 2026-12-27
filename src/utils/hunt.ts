import type { TreasureHunt } from "../../types/TreasureHunt.ts";
import { getLocale, isPlural, type Locale, translate } from "../i18n/index.ts";
import { formatRemainingTime } from "./riddle.ts";

export type HuntSort = "recent" | "rating" | "title";

/**
 * Function to format the number of riddles of a hunt (e.g: 3 énigmes / 3 riddles)
 */
export function formatRiddlesCount(
  hunt: TreasureHunt,
  locale: Locale = getLocale(),
): string {
  const count = hunt.riddles.length;

  return translate(
    isPlural(count, locale) ? "hunt.riddleCountPlural" : "hunt.riddleCount",
    { count },
    locale,
  );
}

/**
 * Function to format the time limit of a hunt (e.g: 1 heure et 30 minutes / 1 hour and 30 minutes)
 */
export function formatHuntDuration(
  hunt: TreasureHunt,
  locale: Locale = getLocale(),
): string {
  return formatRemainingTime(hunt.duration, locale);
}

/**
 * Function to format the average rating of a hunt (e.g: 4,5 / 5 or 4.5 / 5)
 */
export function formatHuntRating(
  hunt: TreasureHunt,
  locale: Locale = getLocale(),
): string {
  if (!hunt.averageStars) {
    return translate("hunt.notRated", {}, locale);
  }

  const formatted =
    locale === "fr"
      ? hunt.averageStars.toFixed(1).replace(".", ",")
      : hunt.averageStars.toFixed(1);

  return `${formatted} / 5`;
}

function normalize(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/gu, "")
    .toLowerCase()
    .trim();
}

/**
 * Returns the hunts matching a search, sorted
 */
export function filterHunts(
  hunts: TreasureHunt[],
  search: string,
  sort: HuntSort,
): TreasureHunt[] {
  const locale = getLocale(),
    query = normalize(search),
    matching = hunts.filter(
      (hunt) =>
        normalize(hunt.title).includes(query) ||
        normalize(hunt.team.name).includes(query),
    );

  return matching.sort((first, second) => {
    if (sort === "rating") {
      return (second.averageStars ?? 0) - (first.averageStars ?? 0);
    }

    if (sort === "title") {
      return first.title.localeCompare(second.title, locale);
    }

    return (
      new Date(second.creationDate).getTime() -
      new Date(first.creationDate).getTime()
    );
  });
}
