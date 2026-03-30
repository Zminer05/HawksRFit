import React, { createContext, useState } from "react";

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
