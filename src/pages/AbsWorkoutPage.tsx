/**
 * AbsWorkoutPage Component
 * -------------------------
 * Displays a list of ab exercises that users can configure and add
 * to their current workout.
 *
 * Responsibilities:
 * - Shows available ab exercises
 * - Collects sets and reps for each exercise
 * - Adds selected exercises to the shared workout context
 * - Allows navigation back to the workout selection page
 *
 * This component currently uses a static exercise list until a database
 * source is integrated.
 */
import React, { useState } from "react";
import { useWorkout } from "../context/useWorkout";
import { useNavigate } from "react-router-dom";
import abdominalCrunchImg from "../assets/SpecificWorkoutImages/abdominal-crunch.jpg";
import obliqueCrunchImg from "../assets/SpecificWorkoutImages/oblique-crunch.webp";
import abCoasterImg from "../assets/SpecificWorkoutImages/ab-coaster.webp";
import hangingLegRaiseImg from "../assets/SpecificWorkoutImages/hanging-leg-raise.jpg";
import dipChairKneeRaiseImg from "../assets/SpecificWorkoutImages/dip-chari-knee-raise.jpg";
import cableCrunchImg from "../assets/SpecificWorkoutImages/cable-crunch.webp";
import rotaryTorsoImg from "../assets/SpecificWorkoutImages/rotary-torso.jpg";

type Exercise = {
  id: number;
  name: string;
  equipment: string;
  image: string;
};

const AbsWorkoutPage: React.FC = () => {
  const navigate = useNavigate();
  const { addExercise } = useWorkout();

  const exercises: Exercise[] = [
    {
      id: 1,
      name: "Abdominal Crunch",
      equipment: "Precor Abdominal Crunch",
      image: abdominalCrunchImg,
    },
    {
      id: 2,
      name: "Oblique Crunch",
      equipment: "Hammer Plate Loaded Abdom Obl Crunch",
      image: obliqueCrunchImg,
    },
    { id: 3, name: "Ab Coaster", equipment: "Ab Coaster", image: abCoasterImg },
    {
      id: 4,
      name: "Hanging Leg Raise",
      equipment: "Chip/Dip/Leg Raise",
      image: hangingLegRaiseImg,
    },
    {
      id: 5,
      name: "Dip Chair Knee Raise",
      equipment: "Dip Chair",
      image: dipChairKneeRaiseImg,
    },
    {
      id: 6,
      name: "Cable Crunch",
      equipment: "Dual Cable Cross",
      image: cableCrunchImg,
    },
    {
      id: 7,
      name: "Rotary Torso",
      equipment: "Precor Rotary Torso",
      image: rotaryTorsoImg,
    },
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

  const handleAddExercise = (exercise: Exercise) => {
    const data = formData[exercise.id] || { sets: "", reps: "" };

    if (!data.sets || !data.reps) {
      alert("Please enter sets and reps first.");
      return;
    }

    addExercise({
      muscleGroup: "Abs",
      exerciseName: exercise.name,
      equipment: exercise.equipment,
      sets: data.sets,
      reps: data.reps,
    });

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

      <h1 className="text-3xl font-bold text-[var(--uncw-teal)] text-center mb-2">
        Abs Workout
      </h1>

      <p className="text-gray-600 text-center mb-10">
        Enter sets and reps, then add exercises
      </p>

      <div className="grid grid-cols-3 gap-8 w-full">
        {exercises.map((exercise) => (
          <div
            key={exercise.id}
            className="rounded-2xl shadow-lg bg-[var(--uncw-teal)] hover:scale-105 hover:shadow-xl transition-all duration-200 flex flex-col justify-between p-6 aspect-square"
          >
            <div>
              <div className="w-full flex justify-center mb-4">
                <img
                  src={exercise.image}
                  alt={exercise.name}
                  className="w-full h-52 object-cover rounded-lg border-2 border-gray-300"
                />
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
              onClick={() => handleAddExercise(exercise)}
              className="uncw-btn-primary w-full"
            >
              Add to Workout
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AbsWorkoutPage;
