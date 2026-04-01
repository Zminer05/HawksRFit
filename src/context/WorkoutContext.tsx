/**
 * WorkoutProvider Component
 * --------------------------
 * Provides global workout state and actions to all child components
 * via React Context.
 *
 * Responsibilities:
 * - Stores the current workout (list of exercises and workout name)
 * - Provides functions to modify the workout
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

  return (
    <WorkoutContext.Provider
      value={{
        exercises,
        addExercise,
        removeExercise,
        workoutName,
        setWorkoutName,
        clearWorkout,
      }}
    >
      {children}
    </WorkoutContext.Provider>
  );
};
