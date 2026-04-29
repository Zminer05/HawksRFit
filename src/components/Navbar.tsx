import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import UNCWlogo from "../assets/NavbarImages/UNCWlogo.png";

/**
 * Builds a usable image URL for profile images coming from the backend.
 * - If the DB already stores a full URL, use it as-is
 * - If the DB stores a relative uploads path, prefix the backend host
 */
const buildProfileImageUrl = (profileImage: string | null) => {
  if (!profileImage) return null;
  if (
    profileImage.startsWith("http://") ||
    profileImage.startsWith("https://")
  ) {
    return profileImage;
  }
  return profileImage;
};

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
  const rawUserId = localStorage.getItem("userId");
  const userId = rawUserId ? Number.parseInt(rawUserId, 10) : Number.NaN;
  const [fullName, setFullName] = useState(() => {
    const firstName = localStorage.getItem("firstName") ?? "";
    const lastName = localStorage.getItem("lastName") ?? "";
    return `${firstName} ${lastName}`.trim();
  });
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const [imageLoadFailed, setImageLoadFailed] = useState(false);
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

  useEffect(() => {
    if (!isLoggedIn || !Number.isFinite(userId)) return;

    const loadIdentity = async () => {
      try {
        const response = await fetch(`/api/users/${userId}/profile`);
        if (!response.ok) return;
        const payload = (await response.json()) as {
          user: { firstName: string; lastName: string; email: string };
        };
        const resolvedName =
          `${payload.user.firstName} ${payload.user.lastName}`.trim();
        setFullName(resolvedName);
        localStorage.setItem("firstName", payload.user.firstName);
        localStorage.setItem("lastName", payload.user.lastName);
        localStorage.setItem("loggedInEmail", payload.user.email);
      } catch {
        // Keep the localStorage-derived fallback if profile request fails.
      }
    };

    loadIdentity();
  }, [isLoggedIn, userId]);

  useEffect(() => {
    const fetchProfileImage = async () => {
      if (!isLoggedIn || !Number.isFinite(userId)) {
        setProfileImage(null);
        setImageLoadFailed(false);
        return;
      }

      try {
        const response = await fetch(`/api/users/${userId}/profile-image`);

        if (!response.ok) {
          throw new Error("Failed to load profile image.");
        }

        const result = (await response.json()) as {
          profileImage: string | null;
        };
        setProfileImage(result.profileImage);
        setImageLoadFailed(false);
      } catch {
        setProfileImage(null);
        setImageLoadFailed(false);
      }
    };

    void fetchProfileImage();
  }, [isLoggedIn, userId, location.pathname]);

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
    setProfileImage(null);
    setImageLoadFailed(false);
    navigate("/login");
  };

  const isOnProfileRoute = location.pathname.startsWith("/profile");
  const welcomeName = fullName;
  const profileImageUrl = buildProfileImageUrl(profileImage);

  return (
    <nav
      className="w-full border-b border-[#0A4A6B] bg-[#003057]"
      aria-label="Main navigation"
    >
      <div className="flex h-20 w-full items-stretch gap-0 overflow-visible">
        <Link
          to="/"
          className={
            "uncw-skew-nav-link uncw-skew-nav-link-brand uncw-nav-endcap-left uncw-nav-banner-brand h-full"
          }
          title="Go to HawksRFit home"
        >
          <span className="uncw-skew-nav-link-label flex items-center gap-2 font-bold text-xl">
            <img src={UNCWlogo} alt="UNCW Logo" className="h-12 w-auto" />
            HawksRFit
          </span>
        </Link>

        {/* Center navigation links for primary app areas. */}
        <ul className="flex h-full flex-1 items-stretch justify-center text-sm">
          <li>
            <Link
              to="/"
              className={`uncw-skew-nav-link uncw-skew-nav-link-home ${isActive("/") ? "uncw-skew-nav-link-active" : ""}`}
              title="Go to Home page"
            >
              <span className="uncw-skew-nav-link-label">Home</span>
            </Link>
          </li>
          <li>
            <Link
              to="/live-rec-data"
              className={`uncw-skew-nav-link ${isActive("/live-rec-data") ? "uncw-skew-nav-link-active" : ""}`}
              title="View live rec center data"
            >
              <span className="uncw-skew-nav-link-label">Live Rec Data</span>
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
          <li>
            <Link
              to="/workouts"
              className={`uncw-skew-nav-link ${isActive("/workouts") ? "uncw-skew-nav-link-active" : ""}`}
              title="View saved workouts"
            >
              <span className="uncw-skew-nav-link-label">Workouts</span>
            </Link>
          </li>
        </ul>

        {/* Right-side authenticated menu (profile icon + dropdown actions). */}
        {isLoggedIn && (
          <div
            className="relative z-50 h-full shrink-0 self-stretch"
            ref={menuRef}
          >
            <button
              type="button"
              title="Open profile menu"
              aria-label="Open profile menu"
              aria-expanded={Boolean(isMenuOpen)}
              onClick={() => setIsMenuOpen((prev) => !prev)}
              className={`uncw-skew-nav-link uncw-skew-nav-link-login uncw-nav-endcap-right uncw-nav-banner-profile h-full min-h-full ${
                isOnProfileRoute ? "uncw-skew-nav-link-active" : ""
              }`}
            >
              <span className="uncw-skew-nav-link-label flex items-center gap-3">
                {!imageLoadFailed && profileImageUrl ? (
                  <img
                    src={profileImageUrl}
                    alt="Your profile"
                    className="h-10 w-10 rounded-full object-cover border border-white"
                    onError={() => setImageLoadFailed(true)}
                  />
                ) : (
                  <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white bg-white/20 text-xs font-bold text-white">
                    {fullName ? fullName.charAt(0).toUpperCase() : "U"}
                  </div>
                )}

                <span className="max-w-56 truncate">
                  {welcomeName ? `Welcome! ${welcomeName}` : "Welcome"}
                </span>
              </span>
            </button>

            {/* Profile dropdown actions for account-related pages. */}
            {isMenuOpen && (
              <div className="absolute right-0 z-50 mt-2 w-56 rounded-xl border border-[var(--uncw-card-border)] bg-[var(--uncw-card-bg)] p-2 text-sm shadow-xl backdrop-blur">
                <Link
                  to="/profile/info"
                  onClick={() => setIsMenuOpen(false)}
                  className="block rounded-lg px-3 py-2 text-[var(--uncw-text)] transition hover:bg-[var(--uncw-surface-soft)] hover:text-[var(--uncw-teal)]"
                >
                  Edit profile
                </Link>
                <Link
                  to="/profile/friends"
                  onClick={() => setIsMenuOpen(false)}
                  className="block rounded-lg px-3 py-2 text-[var(--uncw-text)] transition hover:bg-[var(--uncw-surface-soft)] hover:text-[var(--uncw-teal)]"
                >
                  Friends list
                </Link>
                <Link
                  to="/profile/pr"
                  onClick={() => setIsMenuOpen(false)}
                  className="block rounded-lg px-3 py-2 text-[var(--uncw-text)] transition hover:bg-[var(--uncw-surface-soft)] hover:text-[var(--uncw-teal)]"
                >
                  Personal records
                </Link>
                <div className="my-2 h-px bg-white/15" />
                <button
                  type="button"
                  onClick={handleLogout}
                  className="block w-full rounded-lg px-3 py-2 text-left text-red-400 transition hover:bg-red-500/10"
                >
                  Log out
                </button>
              </div>
            )}
          </div>
        )}

        {/* Right-side fallback action while logged out. */}
        {!isLoggedIn && (
          <Link
            to="/login"
            className={`uncw-skew-nav-link uncw-skew-nav-link-login uncw-nav-endcap-right uncw-nav-banner-profile h-full min-h-full ${isActive("/login") ? "uncw-skew-nav-link-active" : ""}`}
            title="Log in to HawksRFit"
          >
            <span className="uncw-skew-nav-link-label">Login</span>
          </Link>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
