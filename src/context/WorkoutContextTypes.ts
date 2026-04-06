/**
 * WorkoutContextTypes Module
 * ---------------------------
 * Defines TypeScript types and the React context used for managing
 * workout-related state across the application.
 *
 * Responsibilities:
 * - Defines the structure of an exercise (SelectedExercise)
 * - Defines the shape of the workout context (WorkoutContextType)
 * - Creates the WorkoutContext for global state sharing
 */

import { createContext } from "react";

/**
 * SelectedExercise
 * ----------------
 * Represents a single exercise in a workout.
 *
 * Properties:
 * - muscleGroup: string
 *   The muscle group targeted by the exercise
 * - exerciseName: string
 *   The name of the exercise
 * - equipment: string
 *   Equipment required for the exercise
 * - sets: string
 *   Number of sets to perform
 * - reps: string
 *   Number of repetitions per set
 */
export type SelectedExercise = {
  muscleGroup: string;
  exerciseName: string;
  equipment: string;
  sets: string;
  reps: string;
};

/**
 * WorkoutContextType
 * -------------------
 * Defines the structure of the workout context object.
 *
 * Properties:
 * - exercises: SelectedExercise[]
 *   List of exercises currently in the workout
 *
 * - addExercise(exercise: SelectedExercise): void
 *   Adds a new exercise to the workout
 *
 * - removeExercise(index: number): void
 *   Removes an exercise by its index
 *
 * - workoutName: string
 *   Name of the current workout
 *
 * - setWorkoutName(name: string): void
 *   Updates the workout name
 *
 * - clearWorkout(): void
 *   Clears all exercises and resets the workout name
 *
 * - saveWorkout(): Promise<void>
 *   Sends the current workout to the backend for saving
 *
 * - isSaving: boolean
 *   Indicates whether the workout is currently being saved
 */
export type WorkoutContextType = {
  exercises: SelectedExercise[];
  addExercise: (exercise: SelectedExercise) => void;
  removeExercise: (index: number) => void;
  workoutName: string;
  setWorkoutName: (name: string) => void;
  clearWorkout: () => void;
  saveWorkout: () => Promise<void>;
  isSaving: boolean;
};

/**
 * WorkoutContext
 * ---------------
 * React context for sharing workout state across components.
 *
 * Initial Value:
 * - undefined (must be provided by WorkoutProvider)
 *
 * Usage:
 * - Access via the useWorkout custom hook
 *
 * Exceptions:
 * - Components accessing this context without a provider will
 *   result in an error (handled in useWorkout hook)
 */
export const WorkoutContext = createContext<WorkoutContextType | undefined>(
  undefined,
);
