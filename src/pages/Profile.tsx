import { useState } from "react";
import Navbar from "../components/Navbar"; //Importing Navbar component for page header

/*Types*/
interface PRPayload { //Payload for setting a PR being sent to database to be saved 
  exercise: string; //Name of exercise
  value: number;    //PR value of exercise
}

/*PR Section Props*/
interface PRSectionProps {
  exercises: string[]; //List of exercises to choose from
}

/*Personal Record Section*/
function PRSection({ exercises }: PRSectionProps) {
  //State to track exercise selected in dropdown menu
  const [selectedExercise, setSelectedExercise] =
    useState<string>(exercises[0] ?? "");
  
  //State for input value of PR
  const [prInput, setPrInput] = useState<string>("");
  
  //State storing current PRs for each exercise
  const [prValues, setPrValues] = useState<Record<string, number>>(() => {
  const saved = localStorage.getItem("prValues");
  return saved ? JSON.parse(saved) : {};
});

  //Function to handle saving a PR to the database
  const handleSetPR = async () => {
  const floatValue = parseFloat(prInput); // Convert input to number

  // Validate input
  if (isNaN(floatValue)) {
    alert("Please enter a valid number.");
    return;
  }

  // Create payload to send to database
  const payload: PRPayload = {
    exercise: selectedExercise,
    value: floatValue,
  };

  try {
    // Send POST request to backend to save PR
    const response = await fetch("/api/pr", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) throw new Error("Failed to save PR");

    // Update local state with new PR
    setPrValues((prev) => ({
      ...prev,
      [selectedExercise]: floatValue,
    }));

    // Clear input after successful save
    setPrInput("");
  } catch (error) {
    console.error("Error saving PR:", error);
    alert("Error saving PR to backend.");
  }
};

  return (
    <div className="bg-white p-6 rounded shadow mb-6">
      <h2 className="text-xl font-semibold mb-4">Personal Record</h2>

      {/*Dropdown, input, and save button*/}
      <div className="flex flex-col gap-4 mb-4 sm:flex-row sm:items-center">
        <select
          aria-label="Select exercise"
          value={selectedExercise}
          onChange={(e) => setSelectedExercise(e.target.value)}
          className="px-3 py-2 border rounded"
        >
          {/*Populate dropdown with exercises*/}
          {exercises.map((exercise) => (
            <option key={exercise} value={exercise}>
              {exercise}
            </option>
          ))}
        </select>

        {/*Input for PR value*/}
        <input
          type="number"
          step="any"
          value={prInput}
          onChange={(e) => setPrInput(e.target.value)}
          placeholder="Enter PR"
          className="px-3 py-2 border rounded w-full sm:w-auto"
        />

        {/*Save PR button*/}
        <button
          onClick={handleSetPR}
        >
          Save PR
        </button>
      </div>

      {/*Display current PR*/}
      <div>
        <p className="font-medium">Current PR:</p>
        <p>
          {prValues[selectedExercise] !== undefined
            ? `${selectedExercise}: ${prValues[selectedExercise]}`
            : "No record set"}
        </p>
      </div>
    </div>
  );
}

/*Main Profile Page*/
export default function ProfilePage() {
  // Temp list of exercises for dropdown menu
  const exercises = [
    "Bench Press",
    "Squat",
    "Deadlift",
    "Overhead Press",
  ];

  return (
    <div>
      <Navbar />      
      <PRSection exercises={exercises} />
    </div>
  );
}