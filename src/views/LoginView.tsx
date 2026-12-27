import { useEffect } from "react";
import { Link, useLocation } from "wouter";
import FormField from "../components/FormField.tsx";
import Loader from "../components/Loader.tsx";
import PasswordField from "../components/PasswordField.tsx";
import Stylesheet from "../components/Stylesheet.tsx";
import { ROUTES } from "../config.ts";
import { useAuth } from "../contexts/AuthContext.ts";
import { useLanguage } from "../contexts/LanguageContext.ts";
import { useLogin } from "../hooks/useLogin.ts";

function LoginView() {
  const {
      email,
      error,
      handleSubmit,
      isLoading,
      password,
      setEmail,
      setPassword,
    } = useLogin(),
    { translate } = useLanguage(),
    { user } = useAuth(),
    [, setLocation] = useLocation();

  useEffect(() => {
    if (user) {
      setLocation(ROUTES.HOME);
    }
  }, [user]);

  return (
    <div className="loginview">
      <Stylesheet href="/css/LoginView.css" />
      <div className="login-container">
        <h1>{translate("login.title")}</h1>
        <form className="login-form" onSubmit={handleSubmit}>
          {error && (
            <div className="alert alert-danger" role="alert">
              {error}
            </div>
          )}
          <FormField
            label={translate("login.emailLabel")}
            type="email"
            name="email"
            id="email"
            placeholder={translate("login.emailPlaceholder")}
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
            }}
          />

          <PasswordField
            label={translate("login.passwordLabel")}
            name="password"
            id="password"
            placeholder={translate("login.passwordPlaceholder")}
            value={password}
            onChange={(event) => {
              setPassword(event.target.value);
            }}
          />
          <p className="mt-4">
            {translate("login.noAccount")}&nbsp;
            <Link href={ROUTES.REGISTER} className="btn-app-hypertext">
              {translate("login.signUpLink")}
            </Link>
            .
          </p>
          <div className="form-submit">
            <button
              type="submit"
              className="btn-app-primary"
              disabled={isLoading}
            >
              <span className="btn-icon-wrapper">
                {isLoading ? (
                  <Loader isSmall />
                ) : (
                  <img
                    src="/icons/check.png"
                    className="btn-action-icon"
                    alt={translate("login.submitAlt")}
                  />
                )}
              </span>
              <span>
                {isLoading
                  ? translate("login.submitting")
                  : translate("common.submit")}
              </span>
            </button>
          </div>
          <Link href={ROUTES.HOME} className="btn-app-secondary">
            <div className="btn-icon-wrapper">
              <img
                className="btn-action-icon"
                src="/icons/home.png"
                alt={translate("common.backHome")}
              />
            </div>
            <span>{translate("common.backHome")}</span>
          </Link>
        </form>
      </div>
    </div>
  );
}

export default LoginView;
