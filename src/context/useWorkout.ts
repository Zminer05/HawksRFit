import { useContext } from "react";
import { WorkoutContext } from "./WorkoutContext";
import type { WorkoutContextType } from "./WorkoutContext";

export const useWorkout = (): WorkoutContextType => {
  const context = useContext(WorkoutContext);

  if (!context) {
    throw new Error("useWorkout must be used inside WorkoutProvider");
  }

  return context;
};
