/**
 * useWorkout Hook
 * ----------------
 * Custom React hook that provides access to the WorkoutContext.
 *
 * This hook ensures that components can safely consume workout-related
 * state and actions. It also enforces that it must be used within a
 * WorkoutProvider.
 *
 * Module Responsibilities:
 * - Encapsulates access to WorkoutContext
 * - Provides type-safe context usage
 * - Prevents misuse outside of provider scope
 */

import { useContext } from "react";
import { WorkoutContext } from "./WorkoutContextTypes";
import type { WorkoutContextType } from "./WorkoutContextTypes";

/**
 * useWorkout
 * ----------
 * Retrieves the current workout context.
 *
 * Purpose:
 * - Allows components to access shared workout state and functions
 *   (e.g., exercises, workout name, add/remove actions).
 *
 * Parameters:
 * - None
 *
 * Returns:
 * - WorkoutContextType: An object containing workout state and related actions
 *
 * Exceptions:
 * - Throws Error if the hook is used outside of a WorkoutProvider
 */
export const useWorkout = (): WorkoutContextType => {
  const context = useContext(WorkoutContext);

  // Ensure the hook is used within a valid provider
  if (!context) {
    throw new Error("useWorkout must be used inside WorkoutProvider");
  }

  return context;
};
