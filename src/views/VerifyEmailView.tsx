import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import Loader from "../components/Loader.tsx";
import { ROUTES } from "../config.ts";
import { useLanguage } from "../contexts/LanguageContext.ts";
import { translate as translateStatic } from "../i18n/index.ts";
import { verifyEmail } from "../services/authService";

function VerifyEmailView() {
  const { translate } = useLanguage(),
    [status, setStatus] = useState<"loading" | "success" | "error">("loading"),
    [message, setMessage] = useState<string | null>(null),
    hasFetched = useRef(false);

  useEffect(() => {
    if (hasFetched.current) return;
    hasFetched.current = true;

    const queryParams = new URLSearchParams(window.location.search);

    if (!queryParams.has("id")) {
      setStatus("error");
      setMessage(translateStatic("verifyEmail.invalidLink"));
      return;
    }

    verifyEmail(queryParams.toString())
      .then((msg) => {
        setStatus("success");
        setMessage(msg);
      })
      .catch((error: unknown) => {
        setStatus("error");
        setMessage(
          error instanceof Error
            ? error.message
            : translateStatic("verifyEmail.defaultError"),
        );
      });
  }, []);

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-8 col-lg-6">
          <div className="card shadow-sm border-0">
            <div className="card-body p-5 text-center">
              <h2 className="mb-4">{translate("verifyEmail.title")}</h2>

              {status === "loading" && (
                <Loader label={message ?? translate("verifyEmail.loading")} />
              )}

              {status === "success" && (
                <div className="alert alert-success mb-4" role="alert">
                  <h4 className="alert-heading">
                    {translate("verifyEmail.successTitle")}
                  </h4>
                  <p>{message}</p>
                  <hr />
                  <div className="d-flex justify-content-end">
                    <Link href={ROUTES.LOGIN} className="btn btn-success">
                      {translate("verifyEmail.signIn")}
                    </Link>
                  </div>
                </div>
              )}

              {status === "error" && (
                <div className="alert alert-danger mb-4" role="alert">
                  <h4 className="alert-heading">
                    {translate("verifyEmail.errorTitle")}
                  </h4>
                  <p>{message}</p>
                  <hr />
                  <div className="d-flex justify-content-end">
                    <Link href={ROUTES.HOME} className="btn btn-outline-danger">
                      {translate("verifyEmail.backHome")}
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default VerifyEmailView;
