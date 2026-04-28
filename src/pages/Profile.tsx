import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

/**
 * Profile landing page.
 * Displays signed-in identity details and directs users to profile subpages.
 *
 * @returns Profile landing page JSX for authenticated users.
 */
export default function ProfilePage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState(
    localStorage.getItem("loggedInEmail") ?? "",
  );
  const [fullName, setFullName] = useState(() => {
    const firstName = localStorage.getItem("firstName") ?? "";
    const lastName = localStorage.getItem("lastName") ?? "";
    return `${firstName} ${lastName}`.trim();
  });

  // NEW: profile image state
  const [profileImage, setProfileImage] = useState<string | null>(
    localStorage.getItem("profileImage"),
  );

  useEffect(() => {
    // Guard this page for logged-in users only.
    const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
    if (!isLoggedIn) {
      navigate("/login");
      return;
    }

    const rawUserId = localStorage.getItem("userId");
    const userId = rawUserId ? Number.parseInt(rawUserId, 10) : Number.NaN;
    if (!Number.isFinite(userId)) return;

    const loadProfileIdentity = async () => {
      try {
        const response = await fetch(`/api/users/${userId}/profile`);
        if (!response.ok) return;
        const payload = (await response.json()) as {
          user: {
            firstName: string;
            lastName: string;
            email: string;
            profileImage: string | null;
          };
        };
        const resolvedName =
          `${payload.user.firstName} ${payload.user.lastName}`.trim();
        setFullName(resolvedName);
        setEmail(payload.user.email);
        setProfileImage(
          payload.user.profileImage
            ? payload.user.profileImage.startsWith("http")
              ? payload.user.profileImage
              : `http://localhost:3000${payload.user.profileImage}`
            : null,
        );
        localStorage.setItem("firstName", payload.user.firstName);
        localStorage.setItem("lastName", payload.user.lastName);
        localStorage.setItem("loggedInEmail", payload.user.email);
      } catch {
        // Keep local fallback values if profile fetch fails.
      }
    };

    loadProfileIdentity();
  }, [navigate]);

  return (
    <main className="app-shell">
      <div className="app-container uncw-card p-8">
        {/* Profile landing copy; detailed actions live in navbar dropdown. */}
        <h2 className="app-title">Profile</h2>
        <p className="app-subtitle">
          Use profile settings to manage account, privacy, notifications, theme,
          and workout preferences.
        </p>
        <div className="mt-6 flex items-center gap-4">
          {profileImage ? (
            <img
              src={profileImage}
              alt="Profile"
              className="h-28 w-28 rounded-full object-cover"
            />
          ) : (
            <div className="flex h-28 w-28 items-center justify-center rounded-full bg-gray-200 text-sm text-gray-500">
              No photo
            </div>
          )}

          <div>
            <p className="mt-2 text-sm font-medium text-[var(--uncw-text)]">
              {fullName ? `Welcome, ${fullName}.` : "Welcome."}
            </p>
            {email && (
              <p className="mt-2 text-sm text-[var(--uncw-text-muted)]">
                Signed in as: {email}
              </p>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
