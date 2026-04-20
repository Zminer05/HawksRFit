/**
 * ShouldersWorkoutPage Component
 * ------------------------------
 * Displays a list of shoulder exercises that users can configure and add
 * to their current workout.
 *
 * Responsibilities:
 * - Shows available shoulder exercises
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
import convergingShoulderPressImg from "../assets/SpecificWorkoutImages/converging-shoulder-press.jpg";
import machineLateralRaiseImg from "../assets/SpecificWorkoutImages/machine-lateral-raise.jpeg";
import rearDeltFlyImg from "../assets/SpecificWorkoutImages/rear-delt-fly.webp";
import plateLoadedShoulderPressImg from "../assets/SpecificWorkoutImages/plate-loaded-shoulder-press.webp";
import cableLateralRaiseImg from "../assets/SpecificWorkoutImages/cable-lateral-raise.jpg";
import singleArmCableLateralRaiseImg from "../assets/SpecificWorkoutImages/single-arm-cable-lateral-raise.webp";
import cableFrontRaiseImg from "../assets/SpecificWorkoutImages/cable-front-raise.jpg";
import powerCableFrontRaiseImg from "../assets/SpecificWorkoutImages/power-cable-front-raise.jpg";

type Exercise = {
  id: number;
  name: string;
  equipment: string;
  image: string;
};

const ShouldersWorkoutPage: React.FC = () => {
  const navigate = useNavigate();
  const { addExercise } = useWorkout();

  const exercises: Exercise[] = [
    {
      id: 1,
      name: "Converging Shoulder Press",
      equipment: "Precor Converging Shoulder Press",
      image: convergingShoulderPressImg,
    },
    {
      id: 2,
      name: "Machine Lateral Raise",
      equipment: "Precor Lateral Raise",
      image: machineLateralRaiseImg,
    },
    {
      id: 3,
      name: "Rear Delt Fly",
      equipment: "Precor Rear Delt / Pec Fly",
      image: rearDeltFlyImg,
    },
    {
      id: 4,
      name: "Plate Loaded Shoulder Press",
      equipment: "Plate Loaded Shoulder",
      image: plateLoadedShoulderPressImg,
    },
    {
      id: 5,
      name: "Cable Lateral Raise",
      equipment: "Dual Cable Cross",
      image: cableLateralRaiseImg,
    },
    {
      id: 6,
      name: "Single-Arm Cable Lateral Raise",
      equipment: "Functional Trainer",
      image: singleArmCableLateralRaiseImg,
    },
    {
      id: 7,
      name: "Cable Front Raise",
      equipment: "Precor Cable Machine",
      image: cableFrontRaiseImg,
    },
    {
      id: 8,
      name: "Power Cable Front Raise",
      equipment: "Powerlift Cable Machine",
      image: powerCableFrontRaiseImg,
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
      muscleGroup: "Shoulders",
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
        Shoulders Workout
      </h1>

      <p className="text-gray-600 text-center mb-10">
        Enter sets and reps, then add exercises
      </p>

      <div className="grid grid-cols-3 gap-8 w-full">
        {exercises.map((exercise) => (
          <div
            key={exercise.id}
            className="rounded-2xl shadow-lg bg-[var(--uncw-teal)] 
                       hover:scale-105 hover:shadow-xl 
                       transition-all duration-200 
                       flex flex-col justify-between p-6
                       aspect-square"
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

export default ShouldersWorkoutPage;
