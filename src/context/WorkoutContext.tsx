import React, { useState } from "react";
import { WorkoutContext } from "./WorkoutContextTypes";
import type { SelectedExercise } from "./WorkoutContextTypes";

export const WorkoutProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [exercises, setExercises] = useState<SelectedExercise[]>([]);
  const [workoutName, setWorkoutName] = useState("");

  const addExercise = (exercise: SelectedExercise) => {
    setExercises((prev) => [...prev, exercise]);
  };

  const removeExercise = (index: number) => {
    setExercises((prev) => prev.filter((_, i) => i !== index));
  };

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
