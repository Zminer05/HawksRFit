import React from "react";
import workoutAbs from "450PROJECT/src/assets/WorkoutAbs.png";
import workoutBack from "450PROJECT/src/assets/WorkoutBack.png";
import workoutChest from "450PROJECT/src/assets/WorkoutChest.png";
import workoutBiceps from "450PROJECT/src/assets/WorkoutBiceps.png";
import workoutShoulders from "450PROJECT/src/assets/WorkoutShoulders.png";
import workoutTriceps from "450PROJECT/src/assets/WorkoutTriceps.png";
import workoutCalves from "450PROJECT/src/assets/WorkoutCalves.png";
import workoutCalvesFront from "450PROJECT/src/assets/WorkoutCalvesFront.png";
import workoutForearms from "450PROJECT/src/assets/WorkoutForearms.png";
import workoutGlutes from "450PROJECT/src/assets/WorkoutGlutes.png";
import workoutHamstrings from "450PROJECT/src/assets/WorkoutHamstrings.png";
import workoutQuads from "450PROJECT/src/assets/WorkoutQuads.png";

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
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="grid grid-cols-6 grid-rows-2 gap-6 p-8">
        {muscleGroups.map((item) => (
          <button
            key={item.id}
            onClick={() => clicked(item.id)}
            className="w-32 h-32 bg-white rounded-2xl shadow-md overflow-hidden 
                       hover:scale-105 hover:shadow-xl 
                       transition-all duration-200 flex flex-col"
          >
            <img
              src={item.image}
              alt={item.label}
              className="w-full h-24 object-cover"
            />
            <div className="flex-1 flex items-center justify-center text-sm font-semibold">
              {item.label}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default WorkoutCreatorSelectionScreen;
