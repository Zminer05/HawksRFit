import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

/**
 * Top-level app navigation with auth-aware right-side actions.
 * Shows a profile dropdown when logged in and a Login link when logged out.
 *
 * @returns Primary navigation JSX for authenticated and guest sessions.
 */
function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
  const firstName = localStorage.getItem("firstName") ?? "";
  const lastName = localStorage.getItem("lastName") ?? "";
  const fullName = `${firstName} ${lastName}`.trim();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  const isActive = (path: string) => location.pathname === path;

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  /**
   * Clears temporary local auth state after user confirmation.
   *
   * @returns Nothing. Redirects to login route when confirmed.
   * @throws {DOMException} If browser storage is unavailable or blocked.
   */
  const handleLogout = () => {
    const shouldLogout = window.confirm("Are you sure you want to log out?");
    if (!shouldLogout) return;

    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("userId");
    localStorage.removeItem("loggedInEmail");
    localStorage.removeItem("firstName");
    localStorage.removeItem("lastName");
    setIsMenuOpen(false);
    navigate("/login");
  };

  const isOnProfileRoute = location.pathname.startsWith("/profile");
  const welcomeName = fullName;

  return (
    <nav
      className="w-full border-b border-[#0A4A6B] bg-[#003057] shadow-sm"
      aria-label="Main navigation"
    >
      <div className="flex h-20 w-full items-stretch gap-4">
        <Link
          to="/"
          className="uncw-skew-nav-link uncw-skew-nav-link-brand uncw-nav-endcap-left self-center"
          title="Go to HawksRFit home"
        >
          <span className="uncw-nav-endcap-label">HawksRFit</span>
        </Link>
        {/* Center navigation links for primary app areas. */}
        <ul className="mx-auto flex h-full flex-wrap items-stretch justify-center text-sm">
          <li>
            <Link
              to="/"
              className={`uncw-skew-nav-link uncw-skew-nav-link-home ${isActive("/") ? "uncw-skew-nav-link-active" : ""}`}
              title="Go to Home page"
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              to="/equipment"
              className={`${isActive("/equipment")} hover:text-[#FFD166]`}
              title="Browse gym equipment"
            >
              Workouts
              <span className="uncw-skew-nav-link-label">Home</span>
            </Link>
          </li>
          <li>
            <Link
              to="/leaderboards"
              className={`uncw-skew-nav-link ${isActive("/leaderboards") ? "uncw-skew-nav-link-active" : ""}`}
              title="View leaderboards"
            >
              <span className="uncw-skew-nav-link-label">Leaderboards</span>
            </Link>
          </li>
          <li>
            <Link
              to="/workout-split"
              className={`uncw-skew-nav-link ${isActive("/workout-split") ? "uncw-skew-nav-link-active" : ""}`}
              title="See workout split"
            >
              <span className="uncw-skew-nav-link-label">Workout Split</span>
            </Link>
          </li>
          <li>
            <Link
              to="/rec-updates"
              className={`uncw-skew-nav-link ${isActive("/rec-updates") ? "uncw-skew-nav-link-active" : ""}`}
              title="View Rec Center updates"
            >
              <span className="uncw-skew-nav-link-label">Rec Updates</span>
            </Link>
          </li>
        </ul>

        {/* Right-side authenticated menu (profile icon + dropdown actions). */}
        {isLoggedIn && (
          <div className="z-40 flex items-center gap-2">
            <span className="max-w-56 truncate text-sm text-slate-100/90">
              {welcomeName ? `Welcome ${welcomeName}` : "Welcome"}
            </span>
            <div className="relative" ref={menuRef}>
              <button
                type="button"
                title="Open profile menu"
                aria-label="Open profile menu"
                aria-expanded={isMenuOpen}
                onClick={() => setIsMenuOpen((prev) => !prev)}
                className={`rounded-full p-1 transition hover:bg-[#0A4A6B] ${
                  isOnProfileRoute ? "text-[#FFD166]" : "text-slate-100/90"
                }`}
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    d="M12 12.75C14.4853 12.75 16.5 10.7353 16.5 8.25C16.5 5.76472 14.4853 3.75 12 3.75C9.51472 3.75 7.5 5.76472 7.5 8.25C7.5 10.7353 9.51472 12.75 12 12.75Z"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M4.5 20.25C4.5 17.3505 7.8505 15 12 15C16.1495 15 19.5 17.3505 19.5 20.25"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>

              {/* Profile dropdown actions for account-related pages. */}
              {isMenuOpen && (
                <div className="absolute right-1/2 z-50 mt-2 w-56 translate-x-1/2 rounded-xl border border-[#B9DDE0] bg-white p-2 text-sm shadow-xl">
                  <Link
                    to="/profile/info"
                    onClick={() => setIsMenuOpen(false)}
                    className="block rounded-lg px-3 py-2 text-slate-700 transition hover:bg-[#F4F9FB] hover:text-[#003057]"
                  >
                    Edit profile info
                  </Link>
                  <Link
                    to="/profile/friends"
                    onClick={() => setIsMenuOpen(false)}
                    className="block rounded-lg px-3 py-2 text-slate-700 transition hover:bg-[#F4F9FB] hover:text-[#003057]"
                  >
                    Friends list
                  </Link>
                  <Link
                    to="/profile/pr"
                    onClick={() => setIsMenuOpen(false)}
                    className="block rounded-lg px-3 py-2 text-slate-700 transition hover:bg-[#F4F9FB] hover:text-[#003057]"
                  >
                    Personal records
                  </Link>
                  <div className="my-2 h-px bg-slate-200" />
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="block w-full rounded-lg px-3 py-2 text-left text-red-600 transition hover:bg-red-50"
                  >
                    Log out
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Right-side fallback action while logged out. */}
        {!isLoggedIn && (
          <Link
            to="/login"
            className={`uncw-skew-nav-link uncw-skew-nav-link-login uncw-nav-endcap-right self-center ${isActive("/login") ? "uncw-skew-nav-link-active" : ""}`}
            title="Log in to HawksRFit"
          >
            <span className="uncw-nav-endcap-label">Login</span>
          </Link>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
