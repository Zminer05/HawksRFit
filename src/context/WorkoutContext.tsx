import React, { createContext, useContext, useState } from "react";

type SelectedExercise = {
  muscleGroup: string;
  exerciseName: string;
  equipment: string;
  sets: string;
  reps: string;
};

type WorkoutContextType = {
  exercises: SelectedExercise[];
  addExercise: (exercise: SelectedExercise) => void;
  removeExercise: (index: number) => void;
  workoutName: string;
  setWorkoutName: (name: string) => void;
  clearWorkout: () => void;
};

const WorkoutContext = createContext<WorkoutContextType | undefined>(undefined);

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

export const useWorkout = () => {
  const context = useContext(WorkoutContext);
  if (!context)
    throw new Error("useWorkout must be used inside WorkoutProvider");
  return context;
};
