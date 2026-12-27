import type { TeamFilter } from "../../types/Team.ts";
import { useLanguage } from "../contexts/LanguageContext.ts";

const FILTERS = [
  { labelKey: "teams.filterAll", value: "all" },
  { labelKey: "teams.filterMember", value: "member" },
  { labelKey: "teams.filterLeader", value: "leader" },
] as const satisfies readonly { labelKey: string; value: TeamFilter }[];

interface TeamsFiltersProps {
  current: TeamFilter;
  onChange: (value: TeamFilter) => void;
}

function TeamsFilters({ current, onChange }: TeamsFiltersProps) {
  const { translate } = useLanguage();

  return (
    <div
      aria-label={translate("teams.filtersLabel")}
      className="teams-filters"
      role="group"
    >
      {FILTERS.map((item) => (
        <button
          aria-pressed={current === item.value}
          className={
            current === item.value ? "btn-app-primary" : "btn-app-secondary"
          }
          key={item.value}
          onClick={() => {
            onChange(item.value);
          }}
          type="button"
        >
          {translate(item.labelKey)}
        </button>
      ))}
    </div>
  );
}

export default TeamsFilters;
