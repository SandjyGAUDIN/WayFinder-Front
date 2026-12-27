import React, { useState } from "react";
import { translate } from "../i18n";
import { register } from "../services/authService.ts";
import { getPasswordRulesMessage, isPasswordValid } from "../utils/password.ts";

export function useRegister() {
  const [username, setUsername] = useState(""),
    [email, setEmail] = useState(""),
    [firstName, setFirstName] = useState(""),
    [lastName, setLastName] = useState(""),
    [password, setPassword] = useState(""),
    [confirmPassword, setConfirmPassword] = useState(""),
    [error, setError] = useState<string | null>(null),
    [passwordError, setPasswordError] = useState<string | null>(null),
    [isLoading, setIsLoading] = useState(false),
    [isRegistered, setIsRegistered] = useState(false),
    resetErrors = () => {
      setError(null);
      setPasswordError(null);
    };

  function handleSubmit(event: React.SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    resetErrors();

    if (password !== confirmPassword) {
      setError(translate("validation.passwordMismatch"));
      return;
    }

    if (!isPasswordValid(password)) {
      setPasswordError(getPasswordRulesMessage());
      return;
    }

    setIsLoading(true);

    register({ email, firstName, lastName, password, username })
      .then(() => {
        setIsRegistered(true);
      })
      .catch((err: unknown) => {
        setError(
          err instanceof Error ? err.message : translate("errors.generic"),
        );
      })
      .finally(() => {
        setIsLoading(false);
      });
  }

  return {
    confirmPassword,
    email,
    error,
    firstName,
    handleSubmit,
    isLoading,
    isRegistered,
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
  };
}
