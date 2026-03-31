import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const location = useLocation();
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";

  /* Active route: yellow accent on navy bar; inactive links stay light for contrast. */
  const isActive = (path: string) =>
    location.pathname === path
      ? "font-semibold text-[#FFD166]"
      : "text-slate-100/90";
  return (
    <nav
      className="w-full border-b border-[#0A4A6B] bg-[#003057] px-4 py-3 shadow-sm"
      aria-label="Main navigation"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between">
        <Link
          to="/"
          className="text-lg font-semibold text-[#FFD166] hover:text-[#FFE08C]"
          title="Go to HawksRFit home"
        >
          HawksRFit
        </Link>
        <ul className="flex gap-5 text-sm">
          <li>
            <Link
              to="/"
              className={`${isActive("/")} hover:text-[#FFD166]`}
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
              Equipment
            </Link>
          </li>
          <li>
            <Link
              to="/leaderboards"
              className={`${isActive("/leaderboards")} hover:text-[#FFD166]`}
              title="View leaderboards"
            >
              Leaderboards
            </Link>
          </li>
          <li>
            <Link
              to="/workout-split"
              className={`${isActive("/workout-split")} hover:text-[#FFD166]`}
              title="See workout split"
            >
              Workout Split
            </Link>
          </li>
          <li>
            <Link
              to="/rec-updates"
              className={`${isActive("/rec-updates")} hover:text-[#FFD166]`}
              title="View Rec Center updates"
            >
              Rec Updates
            </Link>
          </li>
          <li>
            <Link
              to="/profile"
              className={`${isActive("/profile")} hover:text-[#FFD166]`}
              title="View your profile"
            >
              Profile
            </Link>
          </li>
          {!isLoggedIn && (
            <li>
              <Link
                to="/login"
                className={`${isActive("/login")} hover:text-[#FFD166]`}
                title="Log in to HawksRFit"
              >
                Login
              </Link>
            </li>
          )}
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
