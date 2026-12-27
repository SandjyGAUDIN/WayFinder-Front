import { Link } from "wouter";
import { ROUTES } from "../config.ts";
import { useLanguage } from "../contexts/LanguageContext.ts";
import { useJoinByCode } from "../hooks/useJoinByCode.ts";
import Loader from "./Loader.tsx";

export default function JoinByCodeForm() {
  const { code, error, handleSubmit, isLoading, setCode } = useJoinByCode(),
    { translate } = useLanguage();

  return (
    <form className="button-container" onSubmit={handleSubmit}>
      {error && (
        <div className="alert alert-danger m-0" role="alert">
          {error}
        </div>
      )}

      <label htmlFor="code" className="visually-hidden">
        {translate("joinByCode.label")}
      </label>
      <input
        id="code"
        name="code"
        type="text"
        placeholder={translate("joinByCode.placeholder")}
        className="input"
        autoComplete="off"
        maxLength={6}
        value={code}
        onChange={(event) => {
          setCode(event.target.value.toUpperCase());
        }}
      />

      <button type="submit" className="btn-app-primary" disabled={isLoading}>
        <span className="btn-icon-wrapper">
          {isLoading ? (
            <Loader isSmall />
          ) : (
            <img className="btn-action-icon" src="/icons/enter.png" alt="" />
          )}
        </span>
        <span>
          {translate(isLoading ? "joinByCode.searching" : "joinByCode.join")}
        </span>
      </button>

      <Link to={ROUTES.HUNTS} className="btn-app-secondary">
        <span className="btn-icon-wrapper">
          <i className="bi bi-map-fill" aria-hidden="true"></i>
        </span>
        <span>{translate("joinByCode.browseHunts")}</span>
      </Link>
    </form>
  );
}
