import React, { useState } from "react";
import { useWorkout } from "../context/WorkoutContext";
import { useNavigate } from "react-router-dom";

// Type defiinition for an exercise
type Exercise = {
  id: number;
  name: string;
  equipment: string;
};

const BackWorkoutPage: React.FC = () => {
  // Static list of back exercises (temporary until database is added)
  const navigate = useNavigate();
  const { addExercise } = useWorkout();

  const exercises: Exercise[] = [
    { id: 1, name: "Lat Pulldown", equipment: "Cable Machine" },
    { id: 2, name: "Pull-Up", equipment: "Pull-Up Bar" },
    { id: 3, name: "Seated Cable Row", equipment: "Cable Machine" },
    { id: 4, name: "Bent-Over Barbell Row", equipment: "Barbell" },
    { id: 5, name: "T-Bar Row", equipment: "T-Bar Machine" },
    { id: 6, name: "Single-Arm Dumbbell Row", equipment: "Dumbbell" },
    { id: 7, name: "Face Pull", equipment: "Cable Machine" },
    { id: 8, name: "Deadlift", equipment: "Barbell" },
  ];

  // Stores user input for sets and reps, keyed by exercise id
  const [formData, setFormData] = useState<
    Record<number, { sets: string; reps: string }>
  >({});

  // Updates sets or reps for a specific exercise
  const handleChange = (id: number, field: "sets" | "reps", value: string) => {
    setFormData((prev) => ({
      ...prev,
      [id]: {
        ...prev[id],
        [field]: value,
      },
    }));
  };

  // Adds an exercise to the current workout list
  const handleAddExercise = (exercise: Exercise) => {
    const data = formData[exercise.id] || { sets: "", reps: "" };

    if (!data.sets || !data.reps) {
      alert("Please enter sets and reps first.");
      return;
    }

    addExercise({
      muscleGroup: "Back",
      exerciseName: exercise.name,
      equipment: exercise.equipment,
      sets: data.sets,
      reps: data.reps,
    });

    //Clears input after adding an exercise
    setFormData((prev) => ({
      ...prev,
      [exercise.id]: { sets: "", reps: "" },
    }));
  };

  return (
    <div className="min-h-screen bg-white px-10 py-10">
      <button
        onClick={() => navigate("/workout-creation")}
        className="mb-6 bg-gray-200 text-gray-800 px-4 py-2 rounded-lg hover:bg-gray-300 transition"
      >
        Back to Workout Selection
      </button>

      <h1 className="text-3xl font-bold text-teal-600 text-center mb-2">
        Back Workout
      </h1>

      <p className="text-gray-600 text-center mb-10">
        Enter sets and reps, then add exercises
      </p>

      {/* Grid layout displaying three exercise cards per row */}
      <div className="grid grid-cols-3 gap-8 w-full">
        {exercises.map((exercise) => (
          <div
            key={exercise.id}
            className="bg-teal-500 rounded-2xl shadow-lg
                       hover:scale-105 hover:shadow-xl
                       transition-all duration-200
                       flex flex-col justify-between p-6
                       aspect-square"
          >
            <div>
              {/* Placeholder for future exercise image */}
              <div className="w-full flex justify-center mb-4">
                <div className="w-24 h-24 bg-white rounded-lg" />
              </div>

              {/* Exercise name */}
              <h2 className="text-white font-semibold text-xl text-center mb-2">
                {exercise.name}
              </h2>

              {/* Equipment information */}
              <p className="text-white text-sm text-center mb-4">
                <span className="font-semibold">Equipment:</span>{" "}
                {exercise.equipment}
              </p>

              {/* Sets input */}
              <input
                type="text"
                placeholder="Sets"
                value={formData[exercise.id]?.sets || ""}
                onChange={(e) =>
                  handleChange(exercise.id, "sets", e.target.value)
                }
                className="w-full mb-3 p-2 rounded bg-white text-black"
              />

              {/* Reps input */}
              <input
                type="text"
                placeholder="Reps"
                value={formData[exercise.id]?.reps || ""}
                onChange={(e) =>
                  handleChange(exercise.id, "reps", e.target.value)
                }
                className="w-full mb-4 p-2 rounded bg-white text-black"
              />
            </div>

            {/* Add an exercise to current workout */}
            <button
              onClick={() => handleAddExercise(exercise)}
              className="bg-white text-teal-600 font-semibold rounded-xl py-2 px-4 hover:bg-gray-100 transition"
            >
              Add to Workout
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BackWorkoutPage;
