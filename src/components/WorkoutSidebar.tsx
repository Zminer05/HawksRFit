import { useWorkout } from "../context/WorkoutContext";
import { useState } from "react";

const WorkoutSidebar = () => {
  const {
    exercises,
    removeExercise,
    workoutName,
    setWorkoutName,
    clearWorkout,
  } = useWorkout();
  const [isSaving, setIsSaving] = useState(false);

  const saveWorkout = async () => {
    if (!workoutName.trim()) {
      alert("Enter a workout name");
      return;
    }

    if (exercises.length === 0) {
      alert("Add at least one exercise");
      return;
    }

    setIsSaving(true);

    try {
      const response = await fetch("http://localhost:3000/api/workout/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: workoutName,
          exercises,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to save workout");
      }

      alert("Workout saved!");
      clearWorkout();
    } catch (error) {
      console.error("Error saving workout:", error);
      alert("Failed to save workout");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <aside className="w-1/4 min-h-screen bg-gray-100 p-6 shadow-lg">
      <h2 className="text-xl font-bold mb-4 text-teal-600">Current Workout</h2>

      <input
        type="text"
        placeholder="Workout name"
        value={workoutName}
        onChange={(e) => setWorkoutName(e.target.value)}
        className="w-full mb-4 p-2 rounded border border-gray-300 text-black"
      />

      <div className="space-y-3">
        {exercises.length === 0 ? (
          <p className="text-gray-500">No exercises yet</p>
        ) : (
          exercises.map((exercise, index) => (
            <div
              key={index}
              className="bg-white rounded-lg p-3 shadow flex justify-between items-start gap-3"
            >
              <div>
                <p className="font-semibold text-black">
                  {exercise.exerciseName}
                </p>
                <p className="text-sm text-gray-500">{exercise.muscleGroup}</p>
                <p className="text-sm text-gray-500">{exercise.equipment}</p>
                <p className="text-sm text-gray-700 mt-1">
                  {exercise.sets} sets x {exercise.reps} reps
                </p>
              </div>

              <button
                onClick={() => removeExercise(index)}
                className="text-red-500 hover:text-red-700 font-bold"
              >
                ✕
              </button>
            </div>
          ))
        )}
      </div>

      <div className="pt-4 border-t mt-4"></div>
      <button
        onClick={saveWorkout}
        disabled={isSaving}
        className="w-full bg-teal-600 text-white py-2 rounded-lg hover:bg-teal-700 disabled:bg-gray-400"
      >
        {isSaving ? "Saving..." : "Save Workout"}
      </button>
    </aside>
  );
};

export default WorkoutSidebar;
