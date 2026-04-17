import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTheme } from "../context/useTheme";

/**
 * Profile info editor.
 * Lets a logged-in user update first/last name values stored locally.
 *
 * @returns Profile edit page JSX with first/last name form.
 */
export default function ProfileInfoPage() {
  const navigate = useNavigate();
  const { mode, toggleMode } = useTheme();
  const [firstName, setFirstName] = useState(
    localStorage.getItem("firstName") ?? "",
  );
  const [lastName, setLastName] = useState(
    localStorage.getItem("lastName") ?? "",
  );
  const [message, setMessage] = useState("");

  useEffect(() => {
    // Guard this page for logged-in users only.
    const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
    if (!isLoggedIn) navigate("/login");
  }, [navigate]);

  /**
   * Saves the edited profile name fields to local storage.
   *
   * @param event - Native form submission event from the profile info form.
   * @returns Nothing. Updates local storage and success message state.
   * @throws {DOMException} If browser storage is unavailable or blocked.
   */
  const handleSave = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    // Persist profile edits locally until backend profile API is wired.
    localStorage.setItem("firstName", firstName.trim());
    localStorage.setItem("lastName", lastName.trim());
    setMessage("Profile info updated.");
  };

  return (
    <main className="app-shell">
      <div className="app-container uncw-card p-8">
        <h2 className="app-title">Edit Profile</h2>
        <p className="app-subtitle">Update your first and last name.</p>

        {/* Editable profile identity fields. */}
        <form onSubmit={handleSave} className="mt-6 max-w-xl space-y-4">
          <div className="mb-2 flex items-center justify-between rounded-xl border border-[var(--uncw-border)] bg-[var(--uncw-surface-soft)] px-4 py-3">
            <p className="text-sm font-semibold text-[var(--uncw-text)]">
              Theme preference
            </p>
            <button
              type="button"
              onClick={toggleMode}
              role="switch"
              aria-checked={mode === "dark"}
              className={`theme-switch ${mode === "dark" ? "theme-switch-on" : "theme-switch-off"}`}
              title={`Switch to ${mode === "dark" ? "light" : "dark"} mode`}
              aria-label={`Switch to ${mode === "dark" ? "light" : "dark"} mode`}
            >
              <span className="theme-switch-track">
                <span className="theme-switch-thumb" />
              </span>
              <span className="theme-switch-label">
                {mode === "dark" ? "Dark" : "Light"}
              </span>
            </button>
          </div>

          <div>
            <label
              htmlFor="firstName"
              className="block text-sm font-medium text-[var(--uncw-text)]"
            >
              First name
            </label>
            <input
              id="firstName"
              type="text"
              className="uncw-input"
              value={firstName}
              onChange={(event) => setFirstName(event.target.value)}
              autoComplete="given-name"
            />
          </div>

          <div>
            <label
              htmlFor="lastName"
              className="block text-sm font-medium text-[var(--uncw-text)]"
            >
              Last name
            </label>
            <input
              id="lastName"
              type="text"
              className="uncw-input"
              value={lastName}
              onChange={(event) => setLastName(event.target.value)}
              autoComplete="family-name"
            />
          </div>

          <button type="submit" className="uncw-btn-primary">
            Save changes
          </button>

          {message && (
            <p className="rounded-lg border border-[var(--uncw-border)] bg-[var(--uncw-surface-soft)] px-3 py-2 text-sm text-[var(--uncw-text)]">
              {message}
            </p>
          )}
        </form>
      </div>
    </main>
  );
}
