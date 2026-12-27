import { Link } from "wouter";
import { ROUTES } from "../config.ts";
import { translate } from "../i18n";

function RegisterSuccess({ email }: { email: string }) {
  return (
    <div className="register-form">
      <h2>{translate("register.checkEmailTitle")}</h2>
      <p>{translate("register.checkEmailText", { email })}</p>
      <Link href={ROUTES.LOGIN} className="btn-app-primary">
        <span>{translate("register.goToLogin")}</span>
      </Link>
    </div>
  );
}

export default RegisterSuccess;
