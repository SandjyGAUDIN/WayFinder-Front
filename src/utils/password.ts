import { translate } from "../i18n/index.ts";

/**
 * Checks that the password matches the application security rules
 */
export function isPasswordValid(password: string): boolean {
  return (
    password.length >= 8 &&
    /[A-Z]/u.test(password) &&
    /[0-9]/u.test(password) &&
    /[^A-Za-z0-9]/u.test(password)
  );
}

export function getPasswordRulesMessage(): string {
  return translate("validation.passwordRules");
}
