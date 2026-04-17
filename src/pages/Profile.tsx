import { useEffect } from "react";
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

  useEffect(() => {
    // Guard this page for logged-in users only.
    const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
    if (!isLoggedIn) {
      navigate("/login");
    }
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
        <p className="mt-2 text-sm font-medium text-[var(--uncw-text-muted)]">
          {fullName ? `Welcome, ${fullName}.` : "Welcome."}
        </p>
        {email && (
          <p className="mt-2 text-sm text-[var(--uncw-text-muted)]">
            Signed in as: {email}
          </p>
        )}
      </div>
    </main>
  );
}
