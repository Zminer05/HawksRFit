import React from "react";

const WorkoutCreatorSelectionScreen: React.FC = () => {
  const muscleGroups = [
    { id: 1, image: "C:/Users/bpmar/OneDrive/Pictures/Screenshots 1/WorkoutAbs.png", label: "Abs" },
    { id: 2, image: "C:/Users/bpmar/OneDrive/Pictures/Screenshots 1/WorkoutBack.png", label: "Back" },
    { id: 3, image: "C:/Users/bpmar/OneDrive/Pictures/Screenshots 1/WorkoutChest.png", label: "Chest" },
    { id: 4, image: "C:/Users/bpmar/OneDrive/Pictures/Screenshots 1/WorkoutBiceps.png", label: "Biceps" },
    { id: 5, image: "C:/Users/bpmar/OneDrive/Pictures/Screenshots 1/WorkoutShoulders.png", label: "Shoulders" },
    { id: 6, image: "C:/Users/bpmar/OneDrive/Pictures/Screenshots 1/WorkoutTriceps.png", label: "Triceps" },
    { id: 7, image: "C:/Users/bpmar/OneDrive/Pictures/Screenshots 1/WorkoutCalves.png", label: "Calves" },
    { id: 8, image: "C:/Users/bpmar/OneDrive/Pictures/Screenshots 1/WorkoutCalvesFront.png", label: "Calves Front" },
    { id: 9, image: "C:/Users/bpmar/OneDrive/Pictures/Screenshots 1/WorkoutForearms.png", label: "Forearms" },
    { id: 10, image: "C:/Users/bpmar/OneDrive/Pictures/Screenshots 1/WorkoutGlutes.png", label: "Glutes" },
    { id: 11, image: "C:/Users/bpmar/OneDrive/Pictures/Screenshots 1/WorkoutHamstrings.png", label: "Hamstrings" },
    { id: 12, image: "C:/Users/bpmar/OneDrive/Pictures/Screenshots 1/WorkoutQuads.png", label: "Quads" },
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
