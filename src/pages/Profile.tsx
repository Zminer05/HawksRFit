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
  const [email, setEmail] = useState(localStorage.getItem("loggedInEmail") ?? "");
  const [fullName, setFullName] = useState(() => {
    const firstName = localStorage.getItem("firstName") ?? "";
    const lastName = localStorage.getItem("lastName") ?? "";
    return `${firstName} ${lastName}`.trim();
  });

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
          user: { firstName: string; lastName: string; email: string };
        };
        const resolvedName =
          `${payload.user.firstName} ${payload.user.lastName}`.trim();
        setFullName(resolvedName);
        setEmail(payload.user.email);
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
