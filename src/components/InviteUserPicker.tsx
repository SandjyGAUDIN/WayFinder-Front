import type { UserSuggestion } from "../../types/Team.ts";
import { useLanguage } from "../contexts/LanguageContext.ts";

interface InviteUserPickerProps {
  onRemove: (id: number) => void;
  onSearch: (value: string) => void;
  onSelect: (user: UserSuggestion) => void;
  search: string;
  selected: UserSuggestion[];
  suggestions: UserSuggestion[];
}

function InviteUserPicker({
  onRemove,
  onSearch,
  onSelect,
  search,
  selected,
  suggestions,
}: InviteUserPickerProps) {
  const { translate } = useLanguage();

  return (
    <>
      <label className="invite-field" htmlFor="invite-search">
        <span>{translate("teams.usernameLabel")}</span>
        <input
          autoComplete="off"
          className="teams-search-input"
          id="invite-search"
          onChange={(event) => {
            onSearch(event.target.value);
          }}
          placeholder={translate("teams.usernamePlaceholder")}
          type="search"
          value={search}
        />
      </label>

      {suggestions.length > 0 && (
        <ul className="invite-suggestions">
          {suggestions.map((user) => (
            <li key={user.id}>
              <button
                onClick={() => {
                  onSelect(user);
                }}
                type="button"
              >
                @{user.username}
              </button>
            </li>
          ))}
        </ul>
      )}

      {selected.length > 0 && (
        <ul className="invite-selected">
          {selected.map((user) => (
            <li className="team-badge team-badge--own" key={user.id}>
              @{user.username}
              <button
                aria-label={translate("teams.removeGuest", {
                  username: user.username,
                })}
                onClick={() => {
                  onRemove(user.id);
                }}
                type="button"
              >
                ×
              </button>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

export default InviteUserPicker;
