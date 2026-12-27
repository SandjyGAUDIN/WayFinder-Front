import { useLanguage } from "../contexts/LanguageContext.ts";
import type { HuntSort } from "../utils/hunt.ts";

interface HuntsToolbarProps {
  search: string;
  sort: HuntSort;
  onSearchChange: (search: string) => void;
  onSortChange: (sort: HuntSort) => void;
}

export default function HuntsToolbar({
  onSearchChange,
  onSortChange,
  search,
  sort,
}: HuntsToolbarProps) {
  const { translate } = useLanguage();

  return (
    <div className="hunts-toolbar">
      <div className="hunts-search">
        <label htmlFor="hunts-search" className="visually-hidden">
          {translate("hunts.searchLabel")}
        </label>
        <i className="bi bi-search hunts-search-icon" aria-hidden="true"></i>
        <input
          id="hunts-search"
          type="search"
          className="input hunts-search-input"
          placeholder={translate("hunts.searchPlaceholder")}
          value={search}
          onChange={(event) => {
            onSearchChange(event.target.value);
          }}
        />
      </div>

      <label htmlFor="hunts-sort" className="visually-hidden">
        {translate("hunts.sortLabel")}
      </label>
      <select
        id="hunts-sort"
        className="input hunts-sort"
        value={sort}
        onChange={(event) => {
          onSortChange(event.target.value as HuntSort);
        }}
      >
        <option value="recent">{translate("hunts.sortRecent")}</option>
        <option value="rating">{translate("hunts.sortRating")}</option>
        <option value="title">{translate("hunts.sortTitle")}</option>
      </select>
    </div>
  );
}
