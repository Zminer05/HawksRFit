import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import PRSection from "../components/PRSection";

export default function ProfilePage() {
  const navigate = useNavigate();
  // list of exercises passed to PRSection
  const exercises = ["Bench Press", "Squat", "Deadlift", "Overhead Press"];
  const email = localStorage.getItem("loggedInEmail") ?? "";
  const firstName = localStorage.getItem("firstName") ?? "";
  const lastName = localStorage.getItem("lastName") ?? "";
  const fullName = `${firstName} ${lastName}`.trim();

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
    if (!isLoggedIn) {
      navigate("/login");
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("loggedInEmail");
    localStorage.removeItem("firstName");
    localStorage.removeItem("lastName");
    navigate("/login");
  };

  return (
    <main className="app-shell">
      <div className="app-container uncw-card p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="app-title">Profile</h2>
          <button
            type="button"
            className="uncw-btn-accent"
            onClick={handleLogout}
          >
            Log out
          </button>
        </div>
        <p className="app-subtitle">
          Track your personal records and progress.
        </p>
        <p className="mt-2 text-sm font-medium text-[#0A4A6B]">
          {fullName ? `Welcome, ${fullName}.` : "Welcome."}
        </p>
        {email && (
          <p className="mt-2 text-sm text-slate-600">Signed in as: {email}</p>
        )}
        <div className="mt-6">
          <PRSection exercises={exercises} /> {/* renders PR section */}
        </div>
      </div>
    </main>
  );
}
