import React from "react";
import { Link } from "wouter";
import { ROUTES } from "../config.ts";
import { useLanguage } from "../contexts/LanguageContext.ts";
import FormField from "./FormField.tsx";
import Loader from "./Loader.tsx";
import PasswordField from "./PasswordField.tsx";

interface RegisterFormFieldsProps {
  confirmPassword: string;
  email: string;
  firstName: string;
  lastName: string;
  password: string;
  passwordError: string | null;
  setConfirmPassword: (value: string) => void;
  setEmail: (value: string) => void;
  setFirstName: (value: string) => void;
  setLastName: (value: string) => void;
  setPassword: (value: string) => void;
  setUsername: (value: string) => void;
  username: string;
}

function RegisterFormFields({
  confirmPassword,
  email,
  firstName,
  lastName,
  password,
  passwordError,
  setConfirmPassword,
  setEmail,
  setFirstName,
  setLastName,
  setPassword,
  setUsername,
  username,
}: RegisterFormFieldsProps) {
  const { translate } = useLanguage();

  return (
    <>
      <FormField
        label={translate("register.usernameLabel")}
        type="text"
        name="username"
        id="username"
        placeholder={translate("register.usernamePlaceholder")}
        value={username}
        onChange={(event) => {
          setUsername(event.target.value);
        }}
      />
      <FormField
        label={translate("register.emailLabel")}
        type="email"
        name="email"
        id="email"
        placeholder={translate("register.emailPlaceholder")}
        value={email}
        onChange={(event) => {
          setEmail(event.target.value);
        }}
      />
      <div className="form-field-row">
        <FormField
          label={translate("register.firstNameLabel")}
          type="text"
          name="firstname"
          id="firstname"
          placeholder={translate("register.firstNamePlaceholder")}
          value={firstName}
          onChange={(event) => {
            setFirstName(event.target.value);
          }}
        />
        <FormField
          label={translate("register.lastNameLabel")}
          type="text"
          name="lastname"
          id="lastname"
          placeholder={translate("register.lastNamePlaceholder")}
          value={lastName}
          onChange={(event) => {
            setLastName(event.target.value);
          }}
        />
      </div>

      <PasswordField
        label={translate("register.passwordLabel")}
        name="password"
        id="password"
        placeholder={translate("register.passwordPlaceholder")}
        value={password}
        onChange={(event) => {
          setPassword(event.target.value);
        }}
      />

      <PasswordField
        label={translate("register.confirmPasswordLabel")}
        name="confirm-password"
        id="confirm-password"
        placeholder={translate("register.confirmPasswordPlaceholder")}
        value={confirmPassword}
        onChange={(event) => {
          setConfirmPassword(event.target.value);
        }}
      />

      {passwordError && <p className="field-error">{passwordError}</p>}
    </>
  );
}

function RegisterFormActions({ isLoading }: { isLoading: boolean }) {
  const { translate } = useLanguage();

  return (
    <>
      <p className="mt-1">
        {translate("register.alreadyHaveAccount")}{" "}
        <Link href={ROUTES.LOGIN} className="btn-app-hypertext">
          {translate("register.signInLink")}
        </Link>
        .
      </p>
      <div className="form-submit">
        <button type="submit" className="btn-app-primary" disabled={isLoading}>
          <span className="btn-icon-wrapper">
            {isLoading ? (
              <Loader isSmall />
            ) : (
              <img src="/icons/check.png" className="btn-action-icon" alt="" />
            )}
          </span>
          <span>
            {translate(isLoading ? "register.submitting" : "common.submit")}
          </span>
        </button>
      </div>
      <Link href={ROUTES.HOME} className="btn-app-secondary">
        <div className="btn-icon-wrapper">
          <img
            className="btn-action-icon"
            src="/icons/home.png"
            alt={translate("common.back")}
          />
        </div>
        <span>{translate("common.backHome")}</span>
      </Link>
    </>
  );
}

export interface RegisterFormProps {
  error: string | null;
  handleSubmit: (event: React.SyntheticEvent<HTMLFormElement>) => void;
  isLoading: boolean;
  fields: RegisterFormFieldsProps;
}

function RegisterForm({
  error,
  fields,
  handleSubmit,
  isLoading,
}: RegisterFormProps) {
  return (
    <form className="register-form" onSubmit={handleSubmit}>
      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}
      <RegisterFormFields {...fields} />
      <RegisterFormActions isLoading={isLoading} />
    </form>
  );
}

export default RegisterForm;
