import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import PRSection from "../components/PRSection";

/**
 * Personal records page.
 * Hosts the PR entry/review component for a logged-in user.
 *
 * @returns PR page JSX when session data is valid; otherwise null while redirecting.
 */
export default function ProfilePRPage() {
  const navigate = useNavigate();
  // Keep this source list in sync with PR options shown in PRSection.
  const exercises = ["Bench Press", "Squat", "Deadlift", "Overhead Press"];

  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
  const rawUserId = localStorage.getItem("userId");
  const parsedId = rawUserId ? Number.parseInt(rawUserId, 10) : Number.NaN;
  const userId = isLoggedIn && Number.isFinite(parsedId) ? parsedId : null;

  useEffect(() => {
    if (userId === null) navigate("/login");
  }, [navigate, userId]);

  if (userId === null) {
    return null;
  }

  return (
    <main className="app-shell">
      <div className="app-container uncw-card p-8">
        <h2 className="app-title">Personal Records</h2>
        <p className="app-subtitle">
          Update and review your current PR values.
        </p>
        <div className="mt-6">
          <PRSection exercises={exercises} userId={userId} />
        </div>
      </div>
    </main>
  );
}
