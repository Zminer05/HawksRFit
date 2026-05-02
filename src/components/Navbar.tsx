import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import UNCWlogo from "../assets/NavbarImages/UNCWlogo.png";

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

const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/live-rec-data", label: "Live Rec Data" },
  { to: "/leaderboards", label: "Leaderboards" },
  { to: "/workout-split", label: "Workout Split" },
  { to: "/rec-updates", label: "Rec Updates" },
  { to: "/workouts", label: "Workouts", authRequired: true },
];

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
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const [imageLoadFailed, setImageLoadFailed] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  const isActive = (path: string) => location.pathname === path;

  useEffect(() => {
    setIsMobileOpen(false);
    setIsMenuOpen(false);
  }, [location.pathname]);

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
        if (!response.ok) throw new Error("Failed to load profile image.");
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

  const handleLogout = () => {
    const shouldLogout = window.confirm("Are you sure you want to log out?");
    if (!shouldLogout) return;
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("userId");
    localStorage.removeItem("loggedInEmail");
    localStorage.removeItem("firstName");
    localStorage.removeItem("lastName");
    setIsMenuOpen(false);
    setIsMobileOpen(false);
    setProfileImage(null);
    setImageLoadFailed(false);
    navigate("/login");
  };

  const isOnProfileRoute = location.pathname.startsWith("/profile");
  const profileImageUrl = buildProfileImageUrl(profileImage);

  return (
    <nav
      className="w-full border-b border-[#0A4A6B] bg-[#003057]"
      aria-label="Main navigation"
    >
      {/* ── Desktop navbar ── */}
      <div className="hidden h-20 w-full items-stretch gap-0 overflow-visible md:flex">
        <Link
          to="/"
          className="uncw-skew-nav-link uncw-skew-nav-link-brand uncw-nav-endcap-left uncw-nav-banner-brand h-full"
          title="Go to HawksRFit home"
        >
          <span className="uncw-skew-nav-link-label flex items-center gap-2 font-bold text-xl">
            <img src={UNCWlogo} alt="UNCW Logo" className="h-12 w-auto" />
            HawksRFit
          </span>
        </Link>

        <ul className="flex h-full flex-1 items-stretch justify-center text-sm">
          {NAV_LINKS.filter((link) => !link.authRequired || isLoggedIn).map(
            ({ to, label }) => (
              <li key={to}>
                <Link
                  to={to}
                  className={`uncw-skew-nav-link ${to === "/" ? "uncw-skew-nav-link-home" : ""} ${isActive(to) ? "uncw-skew-nav-link-active" : ""}`}
                  title={label}
                >
                  <span className="uncw-skew-nav-link-label">{label}</span>
                </Link>
              </li>
            ),
          )}
        </ul>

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
                  {fullName ? `Welcome ${fullName}` : "Welcome"}
                </span>
              </span>
            </button>

            {isMenuOpen && (
              <div className="absolute right-0 z-50 mt-2 w-56 rounded-xl border border-[var(--uncw-card-border)] bg-[var(--uncw-card-bg)] p-2 text-sm shadow-xl backdrop-blur">
                <Link
                  to="/profile/settings"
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

      {/* ── Mobile navbar ── */}
      <div className="flex h-16 items-center justify-between px-4 md:hidden">
        <Link to="/" className="flex items-center gap-2">
          <img src={UNCWlogo} alt="UNCW Logo" className="h-9 w-auto" />
          <span className="font-bold text-lg text-[var(--uncw-yellow)]">
            HawksRFit
          </span>
        </Link>

        <button
          type="button"
          aria-label="Toggle menu"
          onClick={() => setIsMobileOpen((prev) => !prev)}
          className="flex h-10 w-10 items-center justify-center rounded-lg text-white transition hover:bg-white/10"
        >
          {isMobileOpen ? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          ) : (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          )}
        </button>
      </div>

      {/* ── Mobile dropdown menu ── */}
      {isMobileOpen && (
        <div className="border-t border-[#0A4A6B] bg-[#003057] pb-4 md:hidden">
          {NAV_LINKS.filter((link) => !link.authRequired || isLoggedIn).map(
            ({ to, label }) => (
              <Link
                key={to}
                to={to}
                className={`block px-4 py-3 text-sm font-semibold transition hover:bg-white/10 ${
                  isActive(to) ? "text-[var(--uncw-yellow)]" : "text-white"
                }`}
              >
                {label}
              </Link>
            ),
          )}

          <div className="my-2 h-px bg-white/15 mx-4" />

          {isLoggedIn ? (
            <>
              <div className="flex items-center gap-3 px-4 py-3">
                {!imageLoadFailed && profileImageUrl ? (
                  <img
                    src={profileImageUrl}
                    alt="Your profile"
                    className="h-9 w-9 rounded-full object-cover border border-white"
                    onError={() => setImageLoadFailed(true)}
                  />
                ) : (
                  <div className="flex h-9 w-9 items-center justify-center rounded-full border border-white bg-white/20 text-xs font-bold text-white">
                    {fullName ? fullName.charAt(0).toUpperCase() : "U"}
                  </div>
                )}
                <span className="text-sm font-semibold text-white">
                  {fullName || "Profile"}
                </span>
              </div>
              <Link
                to="/profile/settings"
                className="block px-4 py-3 text-sm text-white transition hover:bg-white/10"
              >
                Edit profile
              </Link>
              <Link
                to="/profile/friends"
                className="block px-4 py-3 text-sm text-white transition hover:bg-white/10"
              >
                Friends list
              </Link>
              <Link
                to="/profile/pr"
                className="block px-4 py-3 text-sm text-white transition hover:bg-white/10"
              >
                Personal records
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="block w-full px-4 py-3 text-left text-sm text-red-400 transition hover:bg-red-500/10"
              >
                Log out
              </button>
            </>
          ) : (
            <Link
              to="/login"
              className="block px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Login
            </Link>
          )}
        </div>
      )}
    </nav>
  );
}

export default Navbar;
