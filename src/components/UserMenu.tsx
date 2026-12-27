import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import { ROUTES } from "../config.ts";
import { useLanguage } from "../contexts/LanguageContext.ts";
import { useLogout } from "../hooks/useLogout.ts";
import { getUserAvatar, type User } from "../services/user.ts";
import LanguageSwitcher from "./LanguageSwitcher.tsx";
import NotificationMenuItem from "./NotificationMenuItem.tsx";

interface MenuLinksProps {
  onNavigate: () => void;
  translate: ReturnType<typeof useLanguage>["translate"];
}

function AuthenticatedMenuLinks({ onNavigate, translate }: MenuLinksProps) {
  return (
    <>
      <Link
        href={ROUTES.USER_VIEW}
        className="user-menu-item"
        role="menuitem"
        onClick={onNavigate}
      >
        <i className="bi bi-person-fill user-menu-icon"></i>
        {translate("userMenu.profile")}
      </Link>

      <NotificationMenuItem onClick={onNavigate} />

      <Link
        href={ROUTES.USER_SETTINGS}
        className="user-menu-item"
        role="menuitem"
        onClick={onNavigate}
      >
        <i className="bi bi-gear-fill user-menu-icon"></i>
        {translate("userMenu.settings")}
      </Link>
    </>
  );
}

function GuestMenuLinks({ onNavigate, translate }: MenuLinksProps) {
  return (
    <>
      <Link
        href={ROUTES.LOGIN}
        className="user-menu-item"
        role="menuitem"
        onClick={onNavigate}
      >
        <i className="bi bi-box-arrow-in-right user-menu-icon"></i>
        {translate("welcome.login")}
      </Link>

      <Link
        href={ROUTES.REGISTER}
        className="user-menu-item"
        role="menuitem"
        onClick={onNavigate}
      >
        <i className="bi bi-person-plus-fill user-menu-icon"></i>
        {translate("welcome.register")}
      </Link>
    </>
  );
}

function UserMenuAvatar({
  translate,
  user,
}: {
  translate: ReturnType<typeof useLanguage>["translate"];
  user?: User | null;
}) {
  if (user) {
    return (
      <div className="header-avatar-circle">
        <img
          src={getUserAvatar(user.id.toString())}
          alt={translate("profile.avatarAlt", { username: user.username })}
          className="avatar-field-icon"
        />
      </div>
    );
  }

  return (
    <div className="header-button">
      <img
        className="header-button-icon"
        src="/icons/user.png"
        alt={translate("header.accountAlt")}
      />
    </div>
  );
}

export default function UserMenu({ user }: { user?: User | null }) {
  const { translate } = useLanguage(),
    [isOpen, setIsOpen] = useState(false),
    menuRef = useRef<HTMLDivElement>(null),
    handleLogout = useLogout();

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (!menuRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <div className="user-menu" ref={menuRef}>
      <button
        type="button"
        className="user-menu-trigger"
        aria-haspopup="menu"
        aria-expanded={isOpen}
        aria-label={translate("userMenu.ariaLabel")}
        onClick={() => {
          setIsOpen((open) => !open);
        }}
      >
        <UserMenuAvatar translate={translate} user={user} />
      </button>

      {isOpen && (
        <div className="user-menu-dropdown" role="menu">
          {user ? (
            <AuthenticatedMenuLinks
              onNavigate={() => {
                setIsOpen(false);
              }}
              translate={translate}
            />
          ) : (
            <GuestMenuLinks
              onNavigate={() => {
                setIsOpen(false);
              }}
              translate={translate}
            />
          )}

          <div className="user-menu-language">
            <span className="user-menu-language-label">
              <i className="bi bi-globe2 user-menu-icon"></i>
              {translate("userMenu.language")}
            </span>
            <LanguageSwitcher />
          </div>

          {user && (
            <button
              type="button"
              className="user-menu-item user-menu-item-leave"
              role="menuitem"
              onClick={() => {
                setIsOpen(false);
                handleLogout();
              }}
            >
              <i className="bi bi-box-arrow-right user-menu-icon"></i>
              {translate("userMenu.logout")}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
