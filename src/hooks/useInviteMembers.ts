import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import type { UserSuggestion } from "../../types/Team.ts";
import { ROUTES } from "../config.ts";
import {
  inviteMembers,
  searchInvitableUsers,
} from "../services/team-members.ts";

const DEBOUNCE_MS = 250,
  MIN_SEARCH_LENGTH = 2;

export function useInviteMembers(teamId: number) {
  const [search, setSearch] = useState(""),
    [suggestions, setSuggestions] = useState<UserSuggestion[]>([]),
    [selected, setSelected] = useState<UserSuggestion[]>([]),
    [isConfirming, setIsConfirming] = useState(false),
    [isSending, setIsSending] = useState(false),
    [error, setError] = useState<string | null>(null),
    [, setLocation] = useLocation();

  useEffect(() => {
    let isCancelled = false;

    const term = search.trim(),
      timer = setTimeout(
        () => {
          if (term.length < MIN_SEARCH_LENGTH) {
            setSuggestions([]);
            return;
          }

          searchInvitableUsers(term, teamId)
            .then((found) => {
              if (!isCancelled) {
                setSuggestions(found);
              }
            })
            .catch(() => {
              if (!isCancelled) {
                setSuggestions([]);
              }
            });
        },
        term.length < MIN_SEARCH_LENGTH ? 0 : DEBOUNCE_MS,
      );

    return () => {
      isCancelled = true;
      clearTimeout(timer);
    };
  }, [search, teamId]);

  return {
    cancelConfirmation: () => {
      setIsConfirming(false);
    },
    error,
    isConfirming,
    isSending,
    remove: (id: number) => {
      setSelected((current) => current.filter((item) => item.id !== id));
    },
    search,
    select: (user: UserSuggestion) => {
      setSelected((current) =>
        current.some((item) => item.id === user.id)
          ? current
          : [...current, user],
      );
      setSearch("");
      setSuggestions([]);
    },
    selected,
    send: () => {
      setIsSending(true);
      setError(null);

      inviteMembers(
        teamId,
        selected.map((item) => item.username),
      )
        .then(() => {
          setLocation(`${ROUTES.TEAMS}/${teamId.toString()}`);
        })
        .catch((caught: unknown) => {
          setIsConfirming(false);
          setError(
            caught instanceof Error
              ? caught.message
              : "Une erreur est survenue.",
          );
        })
        .finally(() => {
          setIsSending(false);
        });
    },
    setSearch,
    startConfirmation: () => {
      setIsConfirming(true);
    },
    suggestions: suggestions.filter(
      (user) => !selected.some((item) => item.id === user.id),
    ),
  };
}
