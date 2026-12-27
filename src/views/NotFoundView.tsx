import { Link } from "wouter";
import Stylesheet from "../components/Stylesheet.tsx";
import { ROUTES } from "../config.ts";
import { useLanguage } from "../contexts/LanguageContext.ts";

function NotFoundView() {
  const { translate } = useLanguage();

  return (
    <div className="notfoundview">
      <Stylesheet href="/css/NotFoundView.css" />
      <div className="not-found-container">
        <img className="not-found-icon" src="/icons/app-icon.png" alt="" />

        <p className="not-found-code" aria-hidden="true">
          404
        </p>
        <h1>{translate("notFound.title")}</h1>

        <div className="not-found-box">
          <p>{translate("notFound.message")}</p>

          <Link href={ROUTES.HOME} className="btn-app-primary">
            <span className="btn-icon-wrapper">
              <img
                className="btn-action-icon"
                src="/icons/home_white.png"
                alt=""
              />
            </span>
            <span>{translate("common.backHome")}</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default NotFoundView;
