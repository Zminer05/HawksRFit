import React, { useState } from "react";

type Exercise = {
  id: number;
  name: string;
  equipment: string;
};

const HamstringsWorkoutPage: React.FC = () => {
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

  const [formData, setFormData] = useState<
    Record<number, { sets: string; reps: string }>
  >({});

  const handleChange = (id: number, field: "sets" | "reps", value: string) => {
    setFormData((prev) => ({
      ...prev,
      [id]: {
        ...prev[id],
        [field]: value,
      },
    }));
  };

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
              <div className="w-full flex justify-center mb-4">
                <div className="w-24 h-24 bg-white rounded-lg" />
              </div>

              <h2 className="text-white font-semibold text-xl text-center mb-2">
                {exercise.name}
              </h2>

              <p className="text-white text-sm text-center mb-4">
                <span className="font-semibold">Equipment:</span>{" "}
                {exercise.equipment}
              </p>

              <input
                type="text"
                placeholder="Sets"
                value={formData[exercise.id]?.sets || ""}
                onChange={(e) =>
                  handleChange(exercise.id, "sets", e.target.value)
                }
                className="w-full mb-3 p-2 rounded bg-white text-black"
              />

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
