/**
 * WorkoutSidebar Component
 * ------------------------
 * Displays the current workout being built by the user.
 * Allows users to:
 * - View selected exercises
 * - Remove exercises from the workout
 * - Set a workout name
 * - Save the workout to the backend API
 *
 * Relies on WorkoutContext for shared state management.
 */

import { useWorkout } from "../context/useWorkout";
import { useState } from "react";

const WorkoutSidebar = () => {
  /**
   * Extract workout-related state and actions from context.
   */
  const {
    exercises,
    removeExercise,
    workoutName,
    setWorkoutName,
    clearWorkout,
  } = useWorkout();

  /**
   * Tracks whether a save request is currently in progress.
   */
  const [isSaving, setIsSaving] = useState(false);
  const [performedDate, setPerformedDate] = useState(
    new Date().toISOString().slice(0, 10),
  );

  /**
   * saveWorkout
   * -----------
   * Sends the current workout to the backend API for persistence.
   *
   * Behavior:
   * - Validates that a workout name is provided
   * - Ensures at least one exercise exists
   * - Sends POST request with workout data
   * - Clears workout on success
   *
   * Parameters:
   * - None
   *
   * Returns:
   * - Promise<void>
   *
   * Exceptions:
   * - Throws an Error if the API response is not successful
   * - Catches and logs network or server errors
   */
  const saveWorkout = async () => {
    // Validate workout name
    if (!workoutName.trim()) {
      alert("Enter a workout name");
      return;
    }

    // Validate exercise list
    if (exercises.length === 0) {
      alert("Add at least one exercise");
      return;
    }

    const rawUserId = localStorage.getItem("userId");
    const userId = rawUserId ? Number.parseInt(rawUserId, 10) : Number.NaN;
    if (!Number.isFinite(userId)) {
      alert("Please log in again before saving a workout.");
      return;
    }

    setIsSaving(true);

    try {
      const response = await fetch("http://localhost:3000/api/workouts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: workoutName,
          userId,
          performedAt: `${performedDate}T12:00:00.000Z`,
          exercises,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to save workout");
      }

      alert("Workout saved!");
      clearWorkout();
      setPerformedDate(new Date().toISOString().slice(0, 10));
    } catch (error) {
      console.error("Error saving workout:", error);
      alert("Failed to save workout");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <aside className="w-1/4 min-h-screen border-l border-[var(--uncw-card-border)] bg-[var(--uncw-card-bg)] p-6 shadow-lg">
      <h2 className="text-xl font-bold mb-4 text-[var(--uncw-teal)]">
        Current Workout
      </h2>

      <input
        type="text"
        placeholder="Workout name"
        value={workoutName}
        onChange={(e) => setWorkoutName(e.target.value)}
        className="uncw-input mb-4 p-2"
      />
      <div className="mb-4">
        <label
          htmlFor="performed-date"
          className="mb-1 block text-sm font-medium text-[var(--uncw-text)]"
        >
          Workout date
        </label>
        <input
          id="performed-date"
          type="date"
          value={performedDate}
          onChange={(event) => setPerformedDate(event.target.value)}
          className="uncw-input p-2"
        />
      </div>

      <div className="space-y-3">
        {exercises.length === 0 ? (
          <p className="text-[var(--uncw-text-muted)]">No exercises yet</p>
        ) : (
          exercises.map((exercise, index) => (
            <div
              key={index}
              className="flex items-start justify-between gap-3 rounded-lg border border-[var(--uncw-card-border)] bg-[var(--uncw-surface-soft)] p-3 shadow"
            >
              <div>
                <p className="font-semibold text-[var(--uncw-text)]">
                  {exercise.exerciseName}
                </p>
                <p className="text-sm text-[var(--uncw-text-muted)]">
                  {exercise.muscleGroup}
                </p>
                <p className="text-sm text-[var(--uncw-text-muted)]">
                  {exercise.equipment}
                </p>
                <p className="mt-1 text-sm text-[var(--uncw-text)]">
                  {exercise.sets} sets x {exercise.reps} reps
                </p>
              </div>

              <button
                onClick={() => removeExercise(index)}
                className="rounded-md px-2 py-1 font-bold text-red-400 transition hover:bg-red-500/10 hover:text-red-300"
              >
                ✕
              </button>
            </div>
          ))
        )}
      </div>

      <div className="mt-4 border-t border-[var(--uncw-border)] pt-4"></div>
      <button
        onClick={saveWorkout}
        disabled={isSaving}
        className="uncw-btn-teal w-full disabled:opacity-60"
      >
        {isSaving ? "Saving..." : "Save Workout"}
      </button>
    </aside>
  );
};

export default WorkoutSidebar;
