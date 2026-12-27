import { useEffect } from "react";
import { useLocation } from "wouter";
import RegisterForm from "../components/RegisterForm.tsx";
import RegisterSuccess from "../components/RegisterSuccess.tsx";
import Stylesheet from "../components/Stylesheet.tsx";
import { ROUTES } from "../config.ts";
import { useAuth } from "../contexts/AuthContext.ts";
import { useLanguage } from "../contexts/LanguageContext.ts";
import { useRegister } from "../hooks/useRegister.ts";

function RegisterView() {
  const { error, handleSubmit, isLoading, isRegistered, ...fields } =
      useRegister(),
    { translate } = useLanguage(),
    { user } = useAuth(),
    [, setLocation] = useLocation();

  useEffect(() => {
    if (user) {
      setLocation(ROUTES.USER_VIEW);
    }
  }, [user]);

  return (
    <div className="registerview">
      <Stylesheet href="/css/RegisterView.css" />
      <div className="register-container">
        <h1>{translate("register.title")}</h1>
        {isRegistered ? (
          <RegisterSuccess email={fields.email} />
        ) : (
          <RegisterForm
            error={error}
            handleSubmit={handleSubmit}
            isLoading={isLoading}
            fields={fields}
          />
        )}
      </div>
    </div>
  );
}

export default RegisterView;
