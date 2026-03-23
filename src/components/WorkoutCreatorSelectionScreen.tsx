import React from "react";
import workoutAbs from "../assets/WorkoutCreationImages/WorkoutAbs.png";
import workoutBack from "../assets/WorkoutCreationImages/WorkoutBack.png";
import workoutChest from "../assets/WorkoutCreationImages/WorkoutChest.png";
import workoutBiceps from "../assets/WorkoutCreationImages/WorkoutBiceps.png";
import workoutShoulders from "../assets/WorkoutCreationImages/WorkoutShoulders.png";
import workoutTriceps from "../assets/WorkoutCreationImages/WorkoutTriceps.png";
import workoutCalves from "../assets/WorkoutCreationImages/WorkoutCalves.png";
import workoutCalvesFront from "../assets/WorkoutCreationImages/WorkoutCalvesFront.png";
import workoutForearms from "../assets/WorkoutCreationImages/WorkoutForearms.png";
import workoutGlutes from "../assets/WorkoutCreationImages/WorkoutGlutes.png";
import workoutHamstrings from "../assets/WorkoutCreationImages/WorkoutHamstrings.png";
import workoutQuads from "../assets/WorkoutCreationImages/WorkoutQuads.png";

const WorkoutCreatorSelectionScreen: React.FC = () => {
  const muscleGroups = [
    { id: 1, image: workoutAbs, label: "Abs" },
    { id: 2, image: workoutBack, label: "Back" },
    { id: 3, image: workoutChest, label: "Chest" },
    { id: 4, image: workoutBiceps, label: "Biceps" },
    { id: 5, image: workoutShoulders, label: "Shoulders" },
    { id: 6, image: workoutTriceps, label: "Triceps" },
    { id: 7, image: workoutCalves, label: "Calves" },
    { id: 8, image: workoutCalvesFront, label: "Calves Front" },
    { id: 9, image: workoutForearms, label: "Forearms" },
    { id: 10, image: workoutGlutes, label: "Glutes" },
    { id: 11, image: workoutHamstrings, label: "Hamstrings" },
    { id: 12, image: workoutQuads, label: "Quads" },
  ];

  const clicked = (id: number) => {
    console.log(`Clicked item ${id}`);
  };

  return (
    <div className="mt-6 flex items-center justify-center">
      <div className="grid grid-cols-2 gap-6 md:grid-cols-3">
        {muscleGroups.map((item) => (
          <button
            key={item.id}
            onClick={() => clicked(item.id)}
            className="h-40 w-40 rounded-2xl border border-[#0A4A6B] bg-[#008F9C] shadow-lg 
                       hover:scale-105 hover:shadow-xl hover:bg-[#0A9EAC]
                       transition-all duration-200
                       flex flex-col items-center justify-between p-4"
          >
            <div className="flex flex-1 items-center justify-center">
              <img
                src={item.image}
                alt={item.label}
                className="w-20 h-20 object-contain"
              />
            </div>

            <div className="font-semibold text-[#FFD166]">{item.label}</div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default WorkoutCreatorSelectionScreen;
