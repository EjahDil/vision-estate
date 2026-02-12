import { Link, NavLink, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import clsx from "clsx";
import LanguageToggle from "../ui/LanguageToggle";
import ThemeToggle from "../ui/ThemeToggle";
import { clearPending2faUsername, clearSession, loadSession } from "../../api/session";

interface NavItem {
  label: string;
  href: string;
}

interface TopNavProps {
  items?: NavItem[];
  actionLabel?: string;
  actionHref?: string;
}

const TopNav = ({
  items = [
    { label: "nav.discover", href: "/" },
    { label: "nav.catalogue", href: "/catalogue" },
    { label: "nav.vrGallery", href: "/vr-gallery" },
    { label: "nav.about", href: "/about" },
    { label: "nav.contact", href: "/contact" }
  ],
  actionLabel = "nav.signIn",
  actionHref = "/login"
}: TopNavProps) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const session = loadSession();
  const isAuthenticated = Boolean(session?.accessToken);
  const isAuthAction = actionHref === "/login" || actionLabel === "nav.signIn";

  const handleSignOut = () => {
    clearSession();
    clearPending2faUsername();
    navigate("/", { replace: true });
  };

  return (
    <header className="border-b border-border/70 bg-surface/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link to="/" className="flex items-center gap-3 text-lg font-semibold text-ink">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-primary text-white">V</span>
          Vision Estates
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-semibold text-muted md:flex">
          {items.map((item) => (
            <NavLink
              key={item.href}
              to={item.href}
              className={({ isActive }) =>
                clsx("transition", isActive ? "text-ink" : "hover:text-ink")
              }
            >
              {t(item.label)}
            </NavLink>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <LanguageToggle />
          <ThemeToggle />
          {isAuthenticated ? (
            <>
              <div className="hidden rounded-md border border-border px-3 py-1 text-right sm:block">
                <p className="text-xs font-semibold text-ink">{session?.user?.username}</p>
                <p className="text-[10px] uppercase tracking-wide text-muted">
                  {session?.user?.role}
                </p>
                <p className="text-[10px] text-muted">{session?.user?.email}</p>
              </div>
              {!isAuthAction && (
                <Link
                  to={actionHref}
                  className="rounded-md bg-primary px-3 py-1.5 text-xs font-semibold text-white transition hover:brightness-110"
                >
                  {t(actionLabel)}
                </Link>
              )}
              <button
                type="button"
                onClick={handleSignOut}
                className="rounded-md border border-border px-3 py-1.5 text-xs font-semibold text-ink transition hover:bg-surface"
              >
                {t("nav.signOut")}
              </button>
            </>
          ) : isAuthAction ? (
            <>
              <Link
                to="/login"
                className="rounded-md border border-border px-3 py-1.5 text-xs font-semibold text-ink transition hover:bg-surface"
              >
                {t("nav.signIn")}
              </Link>
              <Link
                to="/register"
                className="rounded-md bg-primary px-3 py-1.5 text-xs font-semibold text-white transition hover:brightness-110"
              >
                {t("nav.signUp")}
              </Link>
            </>
          ) : (
            <Link
              to={actionHref}
              className="rounded-md bg-primary px-3 py-1.5 text-xs font-semibold text-white transition hover:brightness-110"
            >
              {t(actionLabel)}
            </Link>
          )}
        </div>
      </div>
    </header>
  );
};

export default TopNav;
