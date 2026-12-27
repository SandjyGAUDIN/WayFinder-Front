import type { ReactNode } from "react";
import { Link } from "wouter";
import { ROUTES } from "../config.ts";
import { useLanguage } from "../contexts/LanguageContext.ts";
import { useSettings } from "../hooks/useSettings.ts";
import { getUserAvatar, getUserBanner, type User } from "../services/user.ts";
import FormField from "./FormField.tsx";
import ImageField from "./ImageField.tsx";
import Loader from "./Loader.tsx";
import PasswordField from "./PasswordField.tsx";

interface SettingsSectionProps {
  children: ReactNode;
  icon: string;
  title: string;
}

function SettingsSection({ children, icon, title }: SettingsSectionProps) {
  return (
    <fieldset className="settings-section">
      <legend>
        <i className={`bi ${icon}`} aria-hidden="true"></i>
        {title}
      </legend>
      {children}
    </fieldset>
  );
}

function SettingsActions({ isLoading }: { isLoading: boolean }) {
  const { translate } = useLanguage();

  return (
    <div className="settings-actions">
      <button type="submit" className="btn-app-primary" disabled={isLoading}>
        <span className="btn-icon-wrapper">
          {isLoading ? (
            <Loader isSmall />
          ) : (
            <img
              src="/icons/check.png"
              className="btn-action-icon"
              alt={translate("settings.submitAlt")}
            />
          )}
        </span>
        <span>{translate(isLoading ? "common.saving" : "common.submit")}</span>
      </button>

      <Link href={ROUTES.USER_VIEW} className="btn-app-decline">
        <span className="btn-icon-wrapper">
          <i className="bi bi-x-circle-fill" aria-hidden="true"></i>
        </span>
        <span>{translate("common.cancel")}</span>
      </Link>
    </div>
  );
}

type SettingsFields = ReturnType<typeof useSettings>["fields"];
type SettingsImages = ReturnType<typeof useSettings>["images"];

const TIMEZONES = Intl.supportedValuesOf("timeZone");

interface ImagesSectionProps {
  images: SettingsImages;
  user: User;
}

function ImagesSection({ images, user }: ImagesSectionProps) {
  const { translate } = useLanguage(),
    userId = user.id.toString();

  return (
    <SettingsSection
      icon="bi-image-fill"
      title={translate("settings.photosSection")}
    >
      <ImageField
        id="avatar"
        kind="avatar"
        label={translate("settings.avatar")}
        field={images.avatar}
        currentUrl={
          user.hasAvatar ? getUserAvatar(userId, user.avatarVersion) : null
        }
      />
      <ImageField
        id="banner"
        kind="banner"
        label={translate("settings.banner")}
        field={images.banner}
        currentUrl={
          user.hasBanner ? getUserBanner(userId, user.bannerVersion) : null
        }
      />
    </SettingsSection>
  );
}

function IdentitySection({ fields }: { fields: SettingsFields }) {
  const { translate } = useLanguage();

  return (
    <SettingsSection
      icon="bi-person-fill"
      title={translate("settings.identitySection")}
    >
      <FormField
        label={translate("settings.usernameLabel")}
        type="text"
        name="username"
        id="username"
        placeholder={translate("settings.usernamePlaceholder")}
        value={fields.username}
        onChange={(event) => {
          fields.setUsername(event.target.value);
        }}
      />
      <div className="form-field-row">
        <FormField
          label={translate("settings.firstNameLabel")}
          type="text"
          name="firstName"
          id="firstName"
          placeholder={translate("settings.firstNamePlaceholder")}
          value={fields.firstName}
          onChange={(event) => {
            fields.setFirstName(event.target.value);
          }}
        />
        <FormField
          label={translate("settings.lastNameLabel")}
          type="text"
          name="lastName"
          id="lastName"
          placeholder={translate("settings.lastNamePlaceholder")}
          value={fields.lastName}
          onChange={(event) => {
            fields.setLastName(event.target.value);
          }}
        />
      </div>
    </SettingsSection>
  );
}

function TimezoneSection({ fields }: { fields: SettingsFields }) {
  const { translate } = useLanguage(),
    timezones = TIMEZONES.includes(fields.timezone)
      ? TIMEZONES
      : [fields.timezone, ...TIMEZONES];

  return (
    <SettingsSection
      icon="bi-globe2"
      title={translate("settings.timezoneSection")}
    >
      <div className="form-field">
        <label htmlFor="timezone" className="visually-hidden">
          {translate("settings.timezoneSection")}
        </label>
        <div className="form-field-input">
          <select
            id="timezone"
            name="timezone"
            value={fields.timezone}
            onChange={(event) => {
              fields.setTimezone(event.target.value);
            }}
          >
            {timezones.map((timezone) => (
              <option key={timezone} value={timezone}>
                {timezone.replaceAll("_", " ")}
              </option>
            ))}
          </select>
        </div>
      </div>
    </SettingsSection>
  );
}

interface UserSettingsProps {
  user: User;
}

export default function UserSettings({ user }: UserSettingsProps) {
  const { error, fields, handleSubmit, images, isLoading } = useSettings(user),
    { translate } = useLanguage();

  return (
    <div className="settings-container">
      <h1>{translate("settings.title")}</h1>

      <form className="settings-form" onSubmit={handleSubmit}>
        {error && (
          <div className="alert alert-danger settings-error" role="alert">
            {error}
          </div>
        )}

        <ImagesSection images={images} user={user} />

        <IdentitySection fields={fields} />

        <SettingsSection
          icon="bi-envelope-fill"
          title={translate("settings.emailSection")}
        >
          <FormField
            label={translate("settings.emailLabel")}
            type="email"
            name="email"
            id="email"
            placeholder={translate("settings.emailPlaceholder")}
            value={fields.email}
            onChange={(event) => {
              fields.setEmail(event.target.value);
            }}
          />
        </SettingsSection>

        <SettingsSection
          icon="bi-lock-fill"
          title={translate("settings.passwordSection")}
        >
          <PasswordField
            label={translate("settings.passwordLabel")}
            name="password"
            id="password"
            placeholder={translate("settings.passwordPlaceholder")}
            required={false}
            value={fields.password}
            onChange={(event) => {
              fields.setPassword(event.target.value);
            }}
          />
          <PasswordField
            label={translate("settings.confirmPasswordLabel")}
            name="confirmPassword"
            id="confirmPassword"
            placeholder={translate("settings.confirmPasswordPlaceholder")}
            required={false}
            value={fields.confirmPassword}
            onChange={(event) => {
              fields.setConfirmPassword(event.target.value);
            }}
          />
        </SettingsSection>

        <TimezoneSection fields={fields} />

        <SettingsActions isLoading={isLoading} />
      </form>
    </div>
  );
}
