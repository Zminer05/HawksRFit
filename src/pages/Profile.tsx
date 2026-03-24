import PRSection from "../components/PRSection";

export default function ProfilePage() {
  // list of exercises passed to PRSection
  const exercises = ["Bench Press", "Squat", "Deadlift", "Overhead Press"];

  return (
    <main className="app-shell">
      <div className="app-container uncw-card p-8">
        <h2 className="app-title">Profile</h2>
        <p className="app-subtitle">
          Track your personal records and progress.
        </p>
        <div className="mt-6">
          <PRSection exercises={exercises} /> {/* renders PR section */}
        </div>
      </div>
    </main>
  );
}
