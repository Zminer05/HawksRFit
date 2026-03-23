import PRSection from "../components/PRSection";

export default function ProfilePage() {
  // list of exercises passed to PRSection
  const exercises = ["Bench Press", "Squat", "Deadlift", "Overhead Press"];

  return (
    <div>
      <PRSection exercises={exercises} /> {/* renders PR section */}
    </div>
  );
}
