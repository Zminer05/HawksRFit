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
  const email = localStorage.getItem("loggedInEmail") ?? "";
  const firstName = localStorage.getItem("firstName") ?? "";
  const lastName = localStorage.getItem("lastName") ?? "";
  const fullName = `${firstName} ${lastName}`.trim();

  // NEW: profile image state
  const [profileImage, setProfileImage] = useState<string | null>(null);

  useEffect(() => {
    // Guard this page for logged-in users only.
    const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
    if (!isLoggedIn) {
      navigate("/login");
      return;
    }

    // NEW: fetch profile image
    async function loadProfileImage() {
      const rawUserId = localStorage.getItem("userId");
      const userId = rawUserId ? Number.parseInt(rawUserId, 10) : Number.NaN;

      if (!Number.isFinite(userId)) return;

      try {
        const response = await fetch(
          `http://localhost:3000/api/users/${userId}/profile-image`,
        );

        if (!response.ok) return;

        const data = await response.json();

        if (data.profileImage) {
          setProfileImage(`http://localhost:3000${data.profileImage}`);
        } else {
          setProfileImage(null);
        }
      } catch {
        setProfileImage(null);
      }
    }

    void loadProfileImage();
  }, [navigate]);

  return (
    <main className="app-shell">
      <div className="app-container uncw-card p-8">
        {/* Profile landing copy; detailed actions live in navbar dropdown. */}
        <h2 className="app-title">Profile</h2>
        <p className="app-subtitle">
          Use the profile menu icon in the navbar to edit your information, view
          friends, and manage personal records.
        </p>

        {/* NEW: profile image display */}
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
            <p className="mt-2 text-sm font-medium text-[#0A4A6B]">
              {fullName ? `Welcome, ${fullName}.` : "Welcome."}
            </p>
            {email && (
              <p className="mt-2 text-sm text-slate-600">
                Signed in as: {email}
              </p>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
