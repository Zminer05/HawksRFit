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

    if (!data.sets || !data.reps) {
      alert("Please enter sets and reps first.");
      return;
    }

    const newExercise: SelectedExercise = {
      muscleGroup: "Hamstrings",
      exerciseName: exercise.name,
      equipment: exercise.equipment,
      sets: data.sets,
      reps: data.reps,
    };

    setSelectedExercises((prev) => [...prev, newExercise]);
  };

  // Removes an exercise from the current workout list
  const removeExercise = (indexToRemove: number) => {
    setSelectedExercises((prev) =>
      prev.filter((_, index) => index !== indexToRemove),
    );
  };

  //Skeleton save function for future database/API connection
  const saveWorkout = async () => {
    if (!workoutName.trim()) {
      alert("Please enter a workout name.");
      return;
    }

    if (selectedExercises.length === 0) {
      alert("Please add at least one exercise to the workout.");
      return;
    }

    const workoutPayload = {
      name: workoutName,
      muscleGroup: "Hamstrings",
      exercises: selectedExercises,
    };

    console.log("Workout ready to save:", workoutPayload);

    setIsSaving(true);

    try {
      // Placeholder for API call to save workout

      alert("Workout save logic is ready to be connected.");
    } catch (error) {
      console.error("Error saving workout:", error);
      alert("An error occurred while saving the workout.");
    } finally {
      setIsSaving(false);
    }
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

      {/* Current workout preview */}
      <div className="mt-12 max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold text-teal-600 mb-4">
          Current Workout
        </h2>

        {/* Workout name input */}
        <input
          type="text"
          placeholder="Enter workout name"
          value={workoutName}
          onChange={(e) => setWorkoutName(e.target.value)}
          className="w-full mb-6 p-3 rounded border border-gray-300 text-black"
        />

        {selectedExercises.length === 0 ? (
          <p className="text-gray-600">No exercises added yet.</p>
        ) : (
          <div className="space-y-4">
            {selectedExercises.map((exercise, index) => (
              <div
                key={index}
                className="bg-gray-100 rounded-xl p-4 flex justify-between items-center"
              >
                <div>
                  <p className="font-semibold text-lg">
                    {exercise.exerciseName}
                  </p>
                  <p className="text-sm text-gray-600">{exercise.equipment}</p>
                </div>

                <div className="text-right">
                  <p>{exercise.sets} sets</p>
                  <p>{exercise.reps} reps</p>
                </div>

                <button
                  onClick={() => removeExercise(index)}
                  className="ml-4 bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Save workout button */}
        <div className="mt-8 flex justify-center">
          <button
            onClick={saveWorkout}
            disabled={isSaving}
            className="bg-teal-600 text-white font-semibold rounded-xl py-3 px-8 hover:bg-teal-700 transition disabled:bg-gray-400"
          >
            {isSaving ? "Saving..." : "Save Workout"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default HamstringsWorkoutPage;
