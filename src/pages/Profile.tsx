import PRSection from "../components/PRSection";

export default function ProfilePage() {
  const exercises = [
    "Bench Press",
    "Squat",
    "Deadlift",
    "Overhead Press",
  ];

  return (
    <div>
      <PRSection exercises={exercises} />
    </div>
  );
}