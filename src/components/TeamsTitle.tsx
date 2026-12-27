interface TeamsTitleProps {
  onClear: () => void;
  query: string;
  totalItems: number;
}
function TeamsTitle({ onClear, query, totalItems }: TeamsTitleProps) {
  return (
    <h1 className="teams-title">
      {totalItems} équipe{totalItems > 1 ? "s" : ""}
      {query && (
        <>
          {" "}
          pour « {query} »
          <button
            aria-label="Effacer la recherche"
            className="teams-clear"
            onClick={onClear}
            type="button"
          >
            ✕
          </button>
        </>
      )}
    </h1>
  );
}

export default TeamsTitle;
