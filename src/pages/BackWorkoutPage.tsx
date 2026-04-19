/**
 * BackWorkoutPage Component
 * -------------------------
 * Displays a list of back exercises that users can configure and add
 * to their current workout.
 *
 * Responsibilities:
 * - Shows available back exercises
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
import latPulldownImg from "../assets/SpecificWorkoutImages/lat-pulldown.jpg";
import divergingLatPulldownImg from "../assets/SpecificWorkoutImages/diverging-lat-pulldown.jpg";
import seatedRowImg from "../assets/SpecificWorkoutImages/seated-row.jpg";
import lowRowImg from "../assets/SpecificWorkoutImages/low-row.webp";
import plateLoadedHighRowImg from "../assets/SpecificWorkoutImages/plate-loaded-high-row.png";
import plateLoadedRowImg from "../assets/SpecificWorkoutImages/plate-loaded-row.jpg";
import cablePulldownImg from "../assets/SpecificWorkoutImages/cable-pulldown.jpg";
import singleArmCableRowImg from "../assets/SpecificWorkoutImages/single-arm-cable-row.jpg";
import straightArmPulldownImg from "../assets/SpecificWorkoutImages/straight-arm-pulldown.png";

type Exercise = {
  id: number;
  name: string;
  equipment: string;
  image: string;
};

const BackWorkoutPage: React.FC = () => {
  const navigate = useNavigate();
  const { addExercise } = useWorkout();

  const exercises: Exercise[] = [
    {
      id: 1,
      name: "Lat Pulldown",
      equipment: "Precor Resolute Multi-Station Lat Pulldown",
      image: latPulldownImg,
    },
    {
      id: 2,
      name: "Diverging Lat Pulldown",
      equipment: "Precor Diverging Lat Pull-Down",
      image: divergingLatPulldownImg,
    },
    {
      id: 3,
      name: "Seated Row",
      equipment: "Precor Diverging Seated Row",
      image: seatedRowImg,
    },
    {
      id: 4,
      name: "Low Row",
      equipment: "Precor Resolute Multi-Station Low Row",
      image: lowRowImg,
    },
    {
      id: 5,
      name: "Plate Loaded High Row",
      equipment: "Plate Loaded High Row",
      image: plateLoadedHighRowImg,
    },
    {
      id: 6,
      name: "Plate Loaded Row",
      equipment: "Plate Loaded Row",
      image: plateLoadedRowImg,
    },
    {
      id: 7,
      name: "Cable Pulldown",
      equipment: "Lat",
      image: cablePulldownImg,
    },
    {
      id: 8,
      name: "Single-Arm Cable Row",
      equipment: "Functional Trainer",
      image: singleArmCableRowImg,
    },
    {
      id: 9,
      name: "Straight-Arm Pulldown",
      equipment: "Precor Cable Machine",
      image: straightArmPulldownImg,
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
      muscleGroup: "Back",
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
        Back Workout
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

export default BackWorkoutPage;
