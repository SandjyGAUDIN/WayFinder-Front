import { useLanguage } from "../contexts/LanguageContext.ts";

interface TeamsPaginationProps {
  lastPage: number;
  onNext: () => void;
  onPrevious: () => void;
  page: number;
}

function TeamsPagination({
  lastPage,
  onNext,
  onPrevious,
  page,
}: TeamsPaginationProps) {
  const { translate } = useLanguage();

  return (
    <nav aria-label={translate("teams.paginationLabel")} className="pagination">
      <button
        className="btn-app-secondary"
        disabled={page <= 1}
        onClick={onPrevious}
        type="button"
      >
        <span>{translate("teams.previous")}</span>
      </button>

      <span>{translate("teams.page", { lastPage, page })}</span>

      <button
        className="btn-app-secondary"
        disabled={page >= lastPage}
        onClick={onNext}
        type="button"
      >
        <span>{translate("teams.next")}</span>
      </button>
    </nav>
  );
}

export default TeamsPagination;
