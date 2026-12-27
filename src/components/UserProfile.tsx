import { type ReactNode, useState } from "react";
import { Link } from "wouter";
import { ROUTES } from "../config.ts";
import { useLanguage } from "../contexts/LanguageContext.ts";
import { getUserAvatar, getUserBanner, type User } from "../services/user.ts";
import { formatLongDate } from "../utils/global.ts";
import LogoutButton from "./LogoutButton.tsx";

interface UserProfileProps {
  user: User;
}

function ProfileHeader({ user }: UserProfileProps) {
  const { translate } = useLanguage(),
    [hasBanner, setHasBanner] = useState(true);

  return (
    <div className={hasBanner ? "avatar-section has-banner" : "avatar-section"}>
      {hasBanner && (
        <img
          src={getUserBanner(user.id.toString())}
          alt=""
          className="profile-banner"
          onError={() => {
            setHasBanner(false);
          }}
        />
      )}
      <div className="avatar-circle">
        <img
          src={getUserAvatar(user.id.toString())}
          alt={translate("profile.avatarAlt", { username: user.username })}
          className="field-icon"
        />
      </div>
      <h1>@{user.username}</h1>
    </div>
  );
}

interface ProfileFieldProps {
  children: ReactNode;
  icon: ReactNode;
  title: string;
}

function ProfileField({ children, icon, title }: ProfileFieldProps) {
  return (
    <div className="field">
      <div className="field-icon-container" aria-hidden="true">
        {icon}
      </div>
      <div className="field-content">
        <h4>{title}</h4>
        {children}
      </div>
    </div>
  );
}

function EmailStatus({ isVerified }: { isVerified: boolean }) {
  const { translate } = useLanguage();

  return isVerified ? (
    <span className="email-status email-status-verified">
      <i className="bi bi-patch-check-fill" aria-hidden="true"></i>
      {translate("profile.emailVerified")}
    </span>
  ) : (
    <span className="email-status email-status-pending">
      <i className="bi bi-exclamation-circle-fill" aria-hidden="true"></i>
      {translate("profile.emailNotVerified")}
    </span>
  );
}

export default function UserProfile({ user }: UserProfileProps) {
  const { locale, translate } = useLanguage();

  return (
    <div className="user-container">
      <ProfileHeader user={user} />

      <div className="fields-container">
        <ProfileField
          title={translate("profile.identity")}
          icon={<img src="/icons/add-user.png" alt="" className="field-icon" />}
        >
          <span>
            {user.firstName} {user.lastName}
          </span>
        </ProfileField>

        <ProfileField
          title={translate("profile.email")}
          icon={<img src="/icons/mail.svg" alt="" className="field-icon" />}
        >
          <span className="field-email">{user.email}</span>
          <EmailStatus isVerified={user.isVerified} />
        </ProfileField>

        <ProfileField
          title={translate("profile.memberSince")}
          icon={<img src="/icons/calendar.svg" alt="" className="field-icon" />}
        >
          <span>{formatLongDate(user.createdAt, locale)}</span>
        </ProfileField>

        <ProfileField
          title={translate("profile.timezone")}
          icon={<i className="bi bi-globe2 field-bi-icon"></i>}
        >
          <span>{user.timezone.replaceAll("_", " ")}</span>
        </ProfileField>
      </div>

      <div className="button-container">
        <Link href={ROUTES.USER_SETTINGS} className="btn-app-primary">
          <div className="btn-icon-wrapper">
            <img
              src="/icons/pen.svg"
              className="btn-action-icon"
              alt={translate("profile.editIconAlt")}
            />
          </div>
          <p className="btn-text">{translate("profile.edit")}</p>
        </Link>

        <Link href={ROUTES.HOME} className="btn-app-secondary btn-home">
          <div className="btn-icon-wrapper">
            <img
              src="/icons/home.png"
              className="btn-action-icon"
              alt={translate("profile.homeIconAlt")}
            />
          </div>
          <p className="btn-text">{translate("common.backHome")}</p>
        </Link>

        <LogoutButton />
      </div>
    </div>
  );
}
