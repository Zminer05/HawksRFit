import React from "react";
import { useNavigate } from "react-router-dom";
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
  const navigate = useNavigate();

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
    switch (id) {
      case 1:
        navigate("/abs");
        break;
      case 2:
        navigate("/back");
        break;
      case 3:
        navigate("/chest");
        break;
      case 4:
        navigate("/biceps");
        break;
      case 5:
        navigate("/shoulders");
        break;
      case 6:
        navigate("/triceps");
        break;
      case 7:
        navigate("/calves");
        break;
      case 8:
        navigate("/calvesfront");
        break;
      case 9:
        navigate("/forearms");
        break;
      case 10:
        navigate("/glutes");
        break;
      case 11:
        navigate("/hamstrings");
        break;
      case 12:
        navigate("/quads");
        break;
      default:
        console.log("No route yet");
    }
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center">
      <div className="grid grid-cols-3 gap-10">
        {muscleGroups.map((item) => (
          <button
            key={item.id}
            onClick={() => clicked(item.id)}
            className="w-44 h-44 bg-teal-500 rounded-2xl shadow-lg 
                       hover:scale-105 hover:shadow-xl 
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

            <div className="text-white font-semibold text-lg">
              {item.label}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default WorkoutCreatorSelectionScreen;