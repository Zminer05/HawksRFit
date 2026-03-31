import { useContext } from "react";
import { WorkoutContext } from "./WorkoutContextTypes";
import type { WorkoutContextType } from "./WorkoutContextTypes";

export const useWorkout = (): WorkoutContextType => {
  const context = useContext(WorkoutContext);

  if (!context) {
    throw new Error("useWorkout must be used inside WorkoutProvider");
  }

  return context;
};
