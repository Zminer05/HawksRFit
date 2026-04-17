import React from "react";
import { useNavigate } from "react-router-dom";
/* Import images for each muscle group */
import workoutAbs from "../assets/WorkoutCreationImages/WorkoutAbs.png";
import workoutBack from "../assets/WorkoutCreationImages/WorkoutBack.png";
import workoutChest from "../assets/WorkoutCreationImages/WorkoutChest.png";
import workoutBiceps from "../assets/WorkoutCreationImages/WorkoutBiceps.png";
import workoutShoulders from "../assets/WorkoutCreationImages/WorkoutShoulders.png";
import workoutTriceps from "../assets/WorkoutCreationImages/WorkoutTriceps.png";
import workoutCalves from "../assets/WorkoutCreationImages/WorkoutCalves.png";
import workoutForearms from "../assets/WorkoutCreationImages/WorkoutForearms.png";
import workoutGlutes from "../assets/WorkoutCreationImages/WorkoutGlutes.png";
import workoutHamstrings from "../assets/WorkoutCreationImages/WorkoutHamstrings.png";
import workoutQuads from "../assets/WorkoutCreationImages/WorkoutQuads.png";

/* Functional component for selecting a muscle group */
const WorkoutCreatorSelectionScreen: React.FC = () => {
  const navigate = useNavigate();

  /*Array of muscle groups with id, image, and label */
  const muscleGroups = [
    { id: 1, image: workoutAbs, label: "Abs" },
    { id: 2, image: workoutBack, label: "Back" },
    { id: 3, image: workoutChest, label: "Chest" },
    { id: 4, image: workoutBiceps, label: "Biceps" },
    { id: 5, image: workoutShoulders, label: "Shoulders" },
    { id: 6, image: workoutTriceps, label: "Triceps" },
    { id: 7, image: workoutCalves, label: "Calves" },
    { id: 8, image: workoutForearms, label: "Forearms" },
    { id: 9, image: workoutGlutes, label: "Glutes" },
    { id: 10, image: workoutHamstrings, label: "Hamstrings" },
    { id: 11, image: workoutQuads, label: "Quads" },
  ];

  const clicked = (id: number) => {
    /* Muscle grid order must stay in sync with route paths in App.tsx. */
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
        navigate("/forearms");
        break;
      case 9:
        navigate("/glutes");
        break;
      case 10:
        navigate("/hamstrings");
        break;
      case 11:
        navigate("/quads");
        break;
      default:
        console.log("No route yet");
    }
  };

  /*JSX for rendering the grid of muscle group buttons */
  return (
    <div className="mt-6 flex items-center justify-center">
      <div className="flex flex-wrap justify-center gap-6 max-w-3xl">
        {muscleGroups.map((item) => (
          <button
            key={item.id}
            onClick={() => clicked(item.id)}
            className="h-40 w-40
                      rounded-xl border border-[var(--uncw-card-border)]
                      bg-[var(--uncw-navy)] text-[var(--uncw-yellow)]
                     shadow-md
                     hover:bg-[color-mix(in_srgb,var(--uncw-navy)_85%,black)] hover:scale-105 hover:shadow-xl
                     active:scale-95
                     transition-all duration-200
                     flex flex-col items-center justify-between p-4"
          >
            {/* Image container */}
            <div className="flex flex-1 items-center justify-center">
              <img
                src={item.image}
                alt={item.label}
                className="w-20 h-20 object-contain opacity-90 group-hover:opacity-100"
              />
            </div>

            {/* Label text */}
            <div className="font-semibold tracking-wide uppercase text-sm">
              {item.label}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default WorkoutCreatorSelectionScreen;
