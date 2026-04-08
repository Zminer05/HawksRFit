/**
 * WorkoutProvider Component
 * --------------------------
 * Provides global workout state and actions to all child components
 * via React Context.
 *
 * Responsibilities:
 * - Stores the current workout (list of exercises and workout name)
 * - Provides functions to modify the workout
 * - Saves the current workout to the backend
 * - Wraps child components so they can access shared state
 *
 * This component must wrap any part of the application that uses
 * the useWorkout hook.
 */

import React, { useState } from "react";
import { WorkoutContext } from "./WorkoutContextTypes";
import type { SelectedExercise } from "./WorkoutContextTypes";

/**
 * WorkoutProvider
 * ----------------
 * React context provider for managing workout-related state.
 *
 * Parameters:
 * - children: React.ReactNode
 *   The child components that will have access to the workout context
 *
 * Returns:
 * - JSX.Element: A context provider wrapping the children
 *
 * Exceptions:
 * - None directly thrown, but improper usage (not wrapping components)
 *   will cause errors in useWorkout hook
 */
export const WorkoutProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  /**
   * State: exercises
   * ----------------
   * Stores the list of selected exercises in the workout
   */
  const [exercises, setExercises] = useState<SelectedExercise[]>([]);

  /**
   * State: workoutName
   * ------------------
   * Stores the name of the current workout
   */
  const [workoutName, setWorkoutName] = useState("");

  /**
   * State: isSaving
   * ----------------
   * Tracks whether the workout is currently being saved to the backend
   */
  const [isSaving, setIsSaving] = useState(false);

  /**
   * addExercise
   * ------------
   * Adds a new exercise to the workout
   *
   * Parameters:
   * - exercise: SelectedExercise
   *   The exercise object to add
   *
   * Returns:
   * - void
   *
   * Exceptions:
   * - None
   */
  const addExercise = (exercise: SelectedExercise) => {
    setExercises((prev) => [...prev, exercise]);
  };

  /**
   * removeExercise
   * ---------------
   * Removes an exercise from the workout by index
   *
   * Parameters:
   * - index: number
   *   The index of the exercise to remove
   *
   * Returns:
   * - void
   *
   * Exceptions:
   * - None (invalid indices are safely ignored by filter)
   */
  const removeExercise = (index: number) => {
    setExercises((prev) => prev.filter((_, i) => i !== index));
  };

  /**
   * clearWorkout
   * --------------
   * Resets the workout by clearing all exercises and the workout name
   *
   * Parameters:
   * - None
   *
   * Returns:
   * - void
   *
   * Exceptions:
   * - None
   */
  const clearWorkout = () => {
    setExercises([]);
    setWorkoutName("");
  };

  /**
   * saveWorkout
   * ------------
   * Sends the current workout and all selected exercises to the backend
   * so it can be saved in the database.
   *
   * Behavior:
   * - Validates that the workout has a name
   * - Validates that at least one exercise has been added
   * - Sends the workout data to the backend API
   * - Clears the workout after a successful save
   *
   * Returns:
   * - Promise<void>
   *
   * Exceptions:
   * - Displays alerts if validation fails
   * - Logs backend or network errors to the console
   */
  const saveWorkout = async () => {
    if (!workoutName.trim()) {
      alert("Please enter a workout name.");
      return;
    }

    if (exercises.length === 0) {
      alert("Please add at least one exercise.");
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
          // userId: 1, // TEMP placeholder until we implement user auth
          exercises,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to save workout.");
      }

      const savedWorkout = await response.json();
      console.log("Saved workout:", savedWorkout);

      alert("Workout saved successfully.");
      clearWorkout();
    } catch (error) {
      console.error("Error saving workout:", error);
      alert("There was a problem saving the workout.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <WorkoutContext.Provider
      value={{
        exercises,
        addExercise,
        removeExercise,
        workoutName,
        setWorkoutName,
        clearWorkout,
        saveWorkout,
        isSaving,
      }}
    >
      {children}
    </WorkoutContext.Provider>
  );
};
