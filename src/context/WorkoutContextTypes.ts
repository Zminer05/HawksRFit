import { createContext } from "react";

export type SelectedExercise = {
  muscleGroup: string;
  exerciseName: string;
  equipment: string;
  sets: string;
  reps: string;
};

export type WorkoutContextType = {
  exercises: SelectedExercise[];
  addExercise: (exercise: SelectedExercise) => void;
  removeExercise: (index: number) => void;
  workoutName: string;
  setWorkoutName: (name: string) => void;
  clearWorkout: () => void;
};

export const WorkoutContext = createContext<WorkoutContextType | undefined>(
  undefined,
);
