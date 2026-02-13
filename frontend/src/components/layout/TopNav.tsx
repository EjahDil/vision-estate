// import { Link, NavLink, useNavigate } from "react-router-dom";
// import { useTranslation } from "react-i18next";
// import clsx from "clsx";
// import LanguageToggle from "../ui/LanguageToggle";
// import ThemeToggle from "../ui/ThemeToggle";
// import { clearPending2faUsername, clearSession, loadSession } from "../../api/session";

// interface NavItem {
//   label: string;
//   href: string;
// }

// interface TopNavProps {
//   items?: NavItem[];
//   actionLabel?: string;
//   actionHref?: string;
// }

// const TopNav = ({
//   items = [
//     { label: "nav.discover", href: "/" },
//     { label: "nav.catalogue", href: "/catalogue" },
//     { label: "nav.about", href: "/about" },
//     { label: "nav.contact", href: "/messages" }
//   ],
//   actionLabel = "nav.signIn",
//   actionHref = "/login"
// }: TopNavProps) => {
//   const { t } = useTranslation();
//   const navigate = useNavigate();
//   const session = loadSession();
//   const isAuthenticated = Boolean(session?.accessToken);
//   const isAuthAction = actionHref === "/login" || actionLabel === "nav.signIn";

//   const handleSignOut = () => {
//     clearSession();
//     clearPending2faUsername();
//     navigate("/", { replace: true });
//   };

//   return (
//     <header className="border-b border-border/70 bg-surface/80 backdrop-blur">
//   <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
//     {/* Logo */}
//     <Link to="/" className="flex items-center gap-3 text-lg font-semibold text-ink">
//       <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-primary text-white">V</span>
//       Vision Estates
//     </Link>

//     {/* Navigation Links */}
//     <nav className="hidden items-center gap-6 text-sm font-semibold text-muted md:flex">
//       {items.map((item) => (
//         <NavLink
//           key={item.href}
//           to={item.href}
//           className={({ isActive }) =>
//             clsx("transition", isActive ? "text-ink" : "hover:text-ink")
//           }
//         >
//           {t(item.label)}
//         </NavLink>
//       ))}
//     </nav>

//     {/* Right side controls */}
//     <div className="flex items-center gap-3">
//       <LanguageToggle />
//       <ThemeToggle />

//       {isAuthenticated ? (
//         <>
//           {/* User info */}
//           <div className="hidden sm:block rounded-md border border-border px-3 py-1 text-right">
//             <p className="text-xs font-semibold text-ink">{session?.user?.username}</p>
//             <p className="text-[10px] uppercase tracking-wide text-muted">{session?.user?.role}</p>
//             <p className="text-[10px] text-muted">{session?.user?.email}</p>
//           </div>

//           {/* Authenticated buttons */}
//           <div className="flex items-center gap-2">
//             {/* Feedback button */}
//             <Link
//               to="/post-viewing-feedback"
//               className="rounded-md bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-blue-700"
//             >
//               Feedback
//             </Link>

//             {/* Optional action button if not login */}
//             {!isAuthAction && (
//               <Link
//                 to={actionHref}
//                 className="rounded-md bg-primary px-3 py-1.5 text-xs font-semibold text-white transition hover:brightness-110"
//               >
//                 {t(actionLabel)}
//               </Link>
//             )}

//             {/* Sign Out button */}
//             <button
//               type="button"
//               onClick={handleSignOut}
//               className="rounded-md border border-border px-3 py-1.5 text-xs font-semibold text-ink transition hover:bg-surface"
//             >
//               {t("nav.signOut")}
//             </button>
//           </div>
//         </>
//       ) : isAuthAction ? (
//         <>
//           <Link
//             to="/login"
//             className="rounded-md border border-border px-3 py-1.5 text-xs font-semibold text-ink transition hover:bg-surface"
//           >
//             {t("nav.signIn")}
//           </Link>
//           <Link
//             to="/register"
//             className="rounded-md bg-primary px-3 py-1.5 text-xs font-semibold text-white transition hover:brightness-110"
//           >
//             {t("nav.signUp")}
//           </Link>
//         </>
//       ) : (
//         <Link
//           to={actionHref}
//           className="rounded-md bg-primary px-3 py-1.5 text-xs font-semibold text-white transition hover:brightness-110"
//         >
//           {t(actionLabel)}
//         </Link>
//       )}
//     </div>
//   </div>
// </header>

//   );
// };

// export default TopNav;


import { Link, NavLink, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import clsx from "clsx";
import LanguageToggle from "../ui/LanguageToggle";
import ThemeToggle from "../ui/ThemeToggle";
import { clearPending2faUsername, clearSession, loadSession } from "../../api/session";
import { useState } from "react";
import Button from "../ui/Button";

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
    { label: "nav.about", href: "/about" },
    { label: "nav.contact", href: "/messages" }
  ],
  actionLabel = "nav.signIn",
  actionHref = "/login"
}: TopNavProps) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const session = loadSession();
  const isAuthenticated = Boolean(session?.accessToken);
  const isAuthAction = actionHref === "/login" || actionLabel === "nav.signIn";

  const userRole = session?.user?.role;

  const [showLogoutModal, setShowLogoutModal] = useState(false);


  const handleSignOut = () => {
  setShowLogoutModal(true);
};
  const confirmSignOut = () => {
  clearSession();
  clearPending2faUsername();
  setShowLogoutModal(false);
  navigate("/", { replace: true });
};



  return (
    <>
    <header className="border-b border-border/70 bg-surface/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link to="/" className="flex items-center gap-3 text-lg font-semibold text-ink">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-primary text-white">V</span>
          Vision Estates
        </Link>

        {/* Navigation Links */}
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

        <div className="flex items-center gap-3">
          <LanguageToggle />
          <ThemeToggle />

          {isAuthenticated ? (
            <>
              {/* User info */}
              <div className="hidden sm:block rounded-md border border-border px-3 py-1 text-right">
                <p className="text-xs font-semibold text-ink">{session?.user?.username}</p>
                <p className="text-[10px] uppercase tracking-wide text-muted">{userRole}</p>
                <p className="text-[10px] text-muted">{session?.user?.email}</p>
              </div>

              <div className="flex items-center gap-2">

                {userRole !== "admin" && (
                  <Link
                    to="/post-viewing-feedback"
                    className="rounded-md bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-blue-700"
                  >
                    Feedback
                  </Link>
                )}

                {userRole === "buyer" && (
                  <Link
                    to="/purchase-verification"
                    className="rounded-md bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-indigo-700"
                  >
                    Purchase Request
                  </Link>
                )}

                {userRole === "agent" && (
                  <Link
                    to="/new-listing-media"
                    className="rounded-md bg-green-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-green-700"
                  >
                    New Listing
                  </Link>
                )}

                {!isAuthAction && userRole !== "admin" && (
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
              </div>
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

        {showLogoutModal && (
  <div className="fixed top-0 left-0 z-50 flex min-h-screen w-full items-center justify-center bg-black/50">
    <div className="bg-white rounded-lg p-6 w-80 text-center shadow-lg translate-y-16">
      <h3 className="text-lg font-semibold mb-2">Confirm Logout</h3>
      <p className="text-sm text-muted mb-4">
        Are you sure you want to log out?
      </p>

      <div className="flex justify-center gap-4">
        <Button
          variant="secondary"
          onClick={() => setShowLogoutModal(false)}
        >
          Cancel
        </Button>

        <Button
          variant="primary"
          onClick={confirmSignOut}
        >
          Logout
        </Button>
      </div>
    </div>
  </div>
)}
</>
  );
};

export default TopNav;

