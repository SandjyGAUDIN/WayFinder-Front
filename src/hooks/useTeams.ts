import { type SyntheticEvent, useEffect, useState } from "react";
import type { Team, TeamFilter } from "../../types/Team.ts";
import { getTeams, getTeamsLastPage } from "../services/teams.ts";

export function useTeams() {
  const [teams, setTeams] = useState<Team[]>([]),
    [page, setPage] = useState(1),
    [lastPage, setLastPage] = useState(1),
    [totalItems, setTotalItems] = useState(0),
    [filter, setFilter] = useState<TeamFilter>("all"),
    [searchInput, setSearchInput] = useState(""),
    [query, setQuery] = useState(""),
    [isLoading, setIsLoading] = useState(true),
    [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isCancelled = false;

    setIsLoading(true);
    setError(null);

    getTeams(page, filter, query)
      .then((collection) => {
        if (isCancelled) {
          return;
        }

        setTeams(collection.member);
        setLastPage(getTeamsLastPage(collection));
        setTotalItems(collection.totalItems);
      })
      .catch((caught: unknown) => {
        if (!isCancelled) {
          setError(
            caught instanceof Error
              ? caught.message
              : "Une erreur est survenue.",
          );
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
  }, [page, filter, query]);

  return {
    changeFilter: (next: TeamFilter) => {
      setFilter(next);
      setPage(1);
    },
    clearSearch: () => {
      setSearchInput("");
      setQuery("");
      setPage(1);
    },
    error,
    filter,
    isLoading,
    lastPage,
    nextPage: () => {
      setPage((current) => Math.min(current + 1, lastPage));
    },
    page,
    previousPage: () => {
      setPage((current) => Math.max(current - 1, 1));
    },
    query,
    searchInput,
    setSearchInput,
    submitSearch: (event: SyntheticEvent) => {
      event.preventDefault();
      setQuery(searchInput.trim());
      setPage(1);
    },
    teams,
    totalItems,
  };
}
