import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

/**
 * Profile info editor.
 * Lets a logged-in user update first/last name values stored locally.
 *
 * @returns Profile edit page JSX with first/last name form.
 */
export default function ProfileInfoPage() {
  const navigate = useNavigate();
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
        <h2 className="app-title">Edit Profile Info</h2>
        <p className="app-subtitle">Update your first and last name.</p>

        {/* Editable profile identity fields. */}
        <form onSubmit={handleSave} className="mt-6 max-w-xl space-y-4">
          <div>
            <label
              htmlFor="firstName"
              className="block text-sm font-medium text-[#003057]"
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
              className="block text-sm font-medium text-[#003057]"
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
            <p className="rounded-lg border border-[#B9DDE0] bg-[#F4F9FB] px-3 py-2 text-sm text-[#0A4A6B]">
              {message}
            </p>
          )}
        </form>
      </div>
    </main>
  );
}
