/**
 * PRForm Component
 * ----------------
 * Provides a form for users to enter and save a personal record (PR)
 * for a selected exercise.
 *
 * Responsibilities:
 * - Display a dropdown of available exercises
 * - Collect the PR value entered by the user
 * - Send the PR data to the backend
 * - Notify the parent component when a PR is successfully saved
 */

import { useState } from "react";
import { savePR } from "../services/prService";
import type { PRPayload } from "../services/prService";

/**
 * PRFormProps
 * -----------
 * Defines the props required by the PRForm component.
 *
 * Properties:
 * - exercises: string[]
 *   List of exercise names available for PR selection
 * - userId: number
 *   Identifier of the user saving the PR
 * - onPRSaved: (exercise: string, value: number) => void
 *   Callback function triggered after a PR is successfully saved
 */
interface PRFormProps {
  exercises: string[];
  userId: number;
  onPRSaved: (exercise: string, value: number) => void;
}

/**
 * PRForm
 * ------
 * Main form component for submitting a personal record.
 */
export default function PRForm({
  exercises,
  userId,
  onPRSaved,
}: PRFormProps) {
  /**
   * State: selectedExercise
   * -----------------------
   * Stores the currently selected exercise from the dropdown.
   */
  const [selectedExercise, setSelectedExercise] = useState<string>(
    exercises[0] ?? "",
  );

  /**
   * State: prInput
   * --------------
   * Stores the PR value entered by the user as a string.
   */
  const [prInput, setPrInput] = useState<string>("");

  /**
   * handleSetPR
   * -----------
   * Validates the entered PR value, sends it to the backend,
   * and updates the parent component after a successful save.
   *
   * Behavior:
   * - Converts the input value to a number
   * - Validates that the entered value is numeric
   * - Creates the payload for the backend
   * - Saves the PR using the service function
   * - Calls the parent callback with the saved PR
   * - Clears the input field after success
   *
   * Returns:
   * - void
   *
   * Exceptions:
   * - Displays an alert if the input is invalid
   * - Displays an alert if the backend save fails
   */
  const handleSetPR = async () => {
    const floatValue = parseFloat(prInput);

    if (isNaN(floatValue)) {
      alert("Please enter a valid number.");
      return;
    }

    const payload: PRPayload = {
      exercise: selectedExercise,
      value: floatValue,
      userId,
    };

    try {
      await savePR(payload);
      onPRSaved(selectedExercise, floatValue);
      setPrInput("");
    } catch (error) {
      console.error("Error saving PR:", error);
      alert("Error saving PR to backend.");
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-3">
      {/* Exercise selection dropdown */}
      <select
        aria-label="Select exercise"
        value={selectedExercise}
        onChange={(e) => setSelectedExercise(e.target.value)}
        className="rounded-xl border border-[#B9DDE0] bg-white px-3 py-2 text-sm text-slate-800 outline-none focus:border-[#008F9C] focus:ring-4 focus:ring-[#D9EEF0]"
      >
        {exercises.map((exercise) => (
          <option key={exercise} value={exercise}>
            {exercise}
          </option>
        ))}
      </select>

      {/* Input for PR value */}
      <input
        type="number"
        step="any"
        value={prInput}
        onChange={(e) => setPrInput(e.target.value)}
        placeholder="Enter PR"
        className="rounded-xl border border-[#B9DDE0] bg-white px-3 py-2 text-sm text-slate-800 outline-none focus:border-[#008F9C] focus:ring-4 focus:ring-[#D9EEF0]"
      />

      {/* Button to save the PR */}
      <button className="uncw-btn-primary" onClick={handleSetPR}>
        Save PR
      </button>
    </div>
  );
}