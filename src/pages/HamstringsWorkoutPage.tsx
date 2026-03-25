import React, { useState } from "react";

// Type defiinition for an exercise
type Exercise = {
  id: number;
  name: string;
  equipment: string;
};

// Type definition for an exercise added to the workout
type SelectedExercise = {
  muscleGroup: string;
  exerciseName: string;
  equipment: string;
  sets: string;
  reps: string;
};

const HamstringsWorkoutPage: React.FC = () => {
  // Static list of hamstring exercises (temporary until database is added)
  const exercises: Exercise[] = [
    { id: 1, name: "Romanian Deadlift", equipment: "Barbell" },
    { id: 2, name: "Lying Leg Curl", equipment: "Machine" },
    { id: 3, name: "Seated Leg Curl", equipment: "Machine" },
    { id: 4, name: "Stiff-Leg Deadlift", equipment: "Barbell" },
    { id: 5, name: "Glute Bridge", equipment: "Barbell" },
    { id: 6, name: "Nordic Hamstring Curl", equipment: "Bodyweight" },
    { id: 7, name: "Single-Leg Deadlift", equipment: "Dumbbell" },
    { id: 8, name: "Cable Pull-Through", equipment: "Cable Machine" },
  ];

  // Stores user input for sets and reps, keyed by exercise id
  const [formData, setFormData] = useState<
    Record<number, { sets: string; reps: string }>
  >({});

  // Stores the exercises the user has added to their workout
  const [selectedExercises, setSelectedExercises] = useState<
    SelectedExercise[]
  >([]);

  // Stores the name of the workout being created
  const [workoutName, setWorkoutName] = useState("");

  // Tracks whether the workout is currently being saved (for future use)
  const [isSaving, setIsSaving] = useState(false);
  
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

  // Handles adding an exercise to the workout (currently logs to console)
  const addExercise = (exercise: Exercise) => {
    const data = formData[exercise.id] || { sets: "", reps: "" };

    console.log("Added:", {
      ...exercise,
      sets: data.sets,
      reps: data.reps,
    });
  };

  return (
    <div className="min-h-screen bg-white px-10 py-10">
      <h1 className="text-3xl font-bold text-teal-600 text-center mb-2">
        Hamstrings Workout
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

              {/* Input for sets */}
              <input
                type="text"
                placeholder="Sets"
                value={formData[exercise.id]?.sets || ""}
                onChange={(e) =>
                  handleChange(exercise.id, "sets", e.target.value)
                }
                className="w-full mb-3 p-2 rounded bg-white text-black"
              />

              {/* Input for reps */}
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

            {/* Button to add exercise to workout */}
            <button
              onClick={() => addExercise(exercise)}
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

export default HamstringsWorkoutPage;
