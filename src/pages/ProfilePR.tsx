import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import PRSection from "../components/PRSection";

/**
 * Personal records page.
 * Hosts the PR entry/review component for a logged-in user.
 */
export default function ProfilePRPage() {
  const navigate = useNavigate();
  // Keep this source list in sync with PR options shown in PRSection.
  const exercises = ["Bench Press", "Squat", "Deadlift", "Overhead Press"];

  useEffect(() => {
    // Guard this page for logged-in users only.
    const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
    if (!isLoggedIn) navigate("/login");
  }, [navigate]);

  return (
    <main className="app-shell">
      <div className="app-container uncw-card p-8">
        <h2 className="app-title">Personal Records</h2>
        <p className="app-subtitle">
          Update and review your current PR values.
        </p>
        <div className="mt-6">
          <PRSection exercises={exercises} />
        </div>
      </div>
    </main>
  );
}
