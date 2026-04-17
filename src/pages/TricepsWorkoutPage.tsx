/**
 * TricepsWorkoutPage Component
 * -------------------------
 * Displays a list of tricep exercises that users can configure and add
 * to their current workout.
 *
 * Responsibilities:
 * - Shows available tricep exercises
 * - Collects sets and reps for each exercise
 * - Adds selected exercises to the shared workout context
 * - Allows navigation back to the workout selection page
 *
 * This component currently uses a static exercise list until a database
 * source is integrated.
 */
import React, { useState } from "react";
import { useWorkout } from "../context/useWorkout";
import { useNavigate } from "react-router-dom";

/**
 * Exercise
 * --------
 * Represents a selectable exercise shown on this page.
 *
 * Properties:
 * - id: number
 *   Unique identifier for the exercise
 * - name: string
 *   Display name of the exercise
 * - equipment: string
 *   Equipment required for the exercise
 */
type Exercise = {
  id: number;
  name: string;
  equipment: string;
};

const TricepsWorkoutPage: React.FC = () => {
  /**
   * Navigation function for routing between pages.
   */
  const navigate = useNavigate();

  /**
   * Shared workout action used to add exercises to the current workout.
   */
  const { addExercise } = useWorkout();

  /**
   * Static list of available tricep exercises.
   */
  const exercises: Exercise[] = [
    { id: 1, name: "Tricep Pushdown", equipment: "Cable Machine" },
    { id: 2, name: "Overhead Tricep Extension", equipment: "Dumbbell" },
    { id: 3, name: "Close-Grip Bench Press", equipment: "Barbell" },
    { id: 4, name: "Skull Crushers", equipment: "EZ Bar" },
    { id: 5, name: "Dips", equipment: "Dip Bars" },
    { id: 6, name: "Rope Pushdown", equipment: "Cable Machine" },
    { id: 7, name: "Machine Tricep Extension", equipment: "Machine" },
  ];

  /**
   * State: formData
   * ---------------
   * Stores sets and reps entered by the user for each exercise,
   * keyed by exercise id.
   */
  const [formData, setFormData] = useState<
    Record<number, { sets: string; reps: string }>
  >({});

  /**
   * handleChange
   * ------------
   * Updates the sets or reps value for a specific exercise.
   *
   * Parameters:
   * - id: number
   *   The unique identifier of the exercise being updated
   * - field: "sets" | "reps"
   *   Indicates which field should be updated
   * - value: string
   *   The new input value entered by the user
   *
   * Returns:
   * - void
   *
   * Exceptions:
   * - None
   */
  const handleChange = (id: number, field: "sets" | "reps", value: string) => {
    setFormData((prev) => ({
      ...prev,
      [id]: {
        ...prev[id],
        [field]: value,
      },
    }));
  };

  /**
   * handleAddExercise
   * -----------------
   * Adds a selected back exercise to the current workout using the
   * sets and reps entered by the user.
   *
   * Behavior:
   * - Retrieves saved input for the selected exercise
   * - Validates that both sets and reps are present
   * - Adds the exercise to the shared workout context
   * - Clears the input fields for that exercise after adding
   *
   * Parameters:
   * - exercise: Exercise
   *   The exercise to add to the workout
   *
   * Returns:
   * - void
   *
   * Exceptions:
   * - None directly thrown
   * - Displays an alert if sets or reps are missing
   */
  const handleAddExercise = (exercise: Exercise) => {
    const data = formData[exercise.id] || { sets: "", reps: "" };

    if (!data.sets || !data.reps) {
      alert("Please enter sets and reps first.");
      return;
    }

    addExercise({
      muscleGroup: "Triceps",
      exerciseName: exercise.name,
      equipment: exercise.equipment,
      sets: data.sets,
      reps: data.reps,
    });

    //Clears input after adding an exercise
    setFormData((prev) => ({
      ...prev,
      [exercise.id]: { sets: "", reps: "" },
    }));
  };

  return (
    <div className="min-h-screen px-10 py-10">
      <button
        onClick={() => navigate("/workout-creation")}
        className="mb-6 bg-gray-200 text-gray-700 px-4 py-2 rounded hover:bg-gray-300 transition"
      >
        Back to Workout Selection
      </button>

      <h1 className="text-3xl font-bold text-[var(--uncw-teal)] text-center mb-2">
        Triceps Workout
      </h1>

      <p className="mb-10 text-center text-[var(--uncw-text-muted)]">
        Enter sets and reps, then add exercises
      </p>

      {/* Grid layout displaying three exercise cards per row */}
      <div className="grid grid-cols-3 gap-8 w-full">
        {exercises.map((exercise) => (
          <div
            key={exercise.id}
            className="rounded-2xl shadow-lg bg-[var(--uncw-teal)]
                       hover:scale-105 hover:shadow-xl
                       transition-all duration-200
                       flex flex-col justify-between p-6
                       aspect-square"
          >
            <div>
              {/* Placeholder for future exercise image */}
              <div className="w-full flex justify-center mb-4">
                <div className="h-24 w-24 rounded-lg border border-[var(--uncw-border)] bg-[var(--uncw-surface-soft)]" />
              </div>

              {/* Exercise name */}
              <h2 className="text-white font-semibold text-xl text-center mb-2">
                {exercise.name}
              </h2>

              {/* Equipment information */}
              <p className="text-white text-sm text-center mb-4">
                <span className="font-semibold">Equipment:</span>{" "}
                {exercise.equipment}
              </p>

              {/* Input for sets */}
              <input
                type="text"
                placeholder="Sets"
                value={formData[exercise.id]?.sets || ""}
                onChange={(e) =>
                  handleChange(exercise.id, "sets", e.target.value)
                }
                className="uncw-input w-full mb-3 p-2 text-sm"
              />

              {/* Input for reps */}
              <input
                type="text"
                placeholder="Reps"
                value={formData[exercise.id]?.reps || ""}
                onChange={(e) =>
                  handleChange(exercise.id, "reps", e.target.value)
                }
                className="uncw-input w-full mb-4 p-2 text-sm"
              />
            </div>

            {/* Button to add exercise to workout */}
            <button
              onClick={() => handleAddExercise(exercise)}
              className="uncw-btn-primary w-full"
            >
              Add to Workout
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TricepsWorkoutPage;
