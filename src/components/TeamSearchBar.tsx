import type { SyntheticEvent } from "react";
import { useLanguage } from "../contexts/LanguageContext.ts";

interface TeamsSearchBarProps {
  onChange: (value: string) => void;
  onSubmit: (event: SyntheticEvent) => void;
  value: string;
}

function TeamsSearchBar({ onChange, onSubmit, value }: TeamsSearchBarProps) {
  const { translate } = useLanguage();

  return (
    <form className="teams-search" onSubmit={onSubmit} role="search">
      <input
        aria-label={translate("teams.searchLabel")}
        className="teams-search-input"
        maxLength={50}
        onChange={(event) => {
          onChange(event.target.value);
        }}
        placeholder={translate("teams.searchPlaceholder")}
        type="search"
        value={value}
      />
      <button className="btn-app-primary" type="submit">
        {translate("teams.search")}
      </button>
    </form>
  );
}

export default TeamsSearchBar;
