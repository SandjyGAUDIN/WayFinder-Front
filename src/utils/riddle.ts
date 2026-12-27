import { getLocale, isPlural, type Locale, translate } from "../i18n/index.ts";

const ENGLISH_ORDINALS: Partial<Record<number, string>> = {
  1: "st",
  2: "nd",
  3: "rd",
};

function formatEnglishOrdinal(rank: number): string {
  const mod100 = rank % 100,
    suffix =
      mod100 >= 11 && mod100 <= 13
        ? "th"
        : (ENGLISH_ORDINALS[rank % 10] ?? "th");

  return `${rank.toString()}${suffix}`;
}

/**
 * Function to format a rank as (e.g: 1er, 4ème / 1st, 4th)
 * @param rank number
 * @param locale Locale
 * @return string
 */
export function formatRank(rank: number, locale: Locale = getLocale()): string {
  if (locale === "en") {
    return formatEnglishOrdinal(rank);
  }

  return rank === 1 ? "1er" : `${rank.toString()}ème`;
}

/**
 * Function to format a remaining time in seconds (e.g: 2 heures et 35 minutes / 2 hours and 35 minutes)
 *
 * @param totalSeconds number
 * @param locale Locale
 * @return string
 */
export function formatRemainingTime(
  totalSeconds: number,
  locale: Locale = getLocale(),
): string {
  const hours = Math.floor(totalSeconds / 3600),
    minutes = Math.floor((totalSeconds % 3600) / 60),
    parts: string[] = [],
    seconds = Math.round(totalSeconds % 60);

  if (hours > 0) {
    parts.push(
      `${hours.toString()} ${translate(isPlural(hours, locale) ? "time.hours" : "time.hour", {}, locale)}`,
    );
  }

  if (minutes > 0 || hours > 0) {
    parts.push(
      `${minutes.toString()} ${translate(isPlural(minutes, locale) ? "time.minutes" : "time.minute", {}, locale)}`,
    );
  }

  if ((seconds > 0 || totalSeconds === 0) && hours === 0) {
    parts.push(
      `${seconds.toString()} ${translate(isPlural(seconds, locale) ? "time.seconds" : "time.second", {}, locale)}`,
    );
  }

  return parts.join(translate("time.and", {}, locale));
}
