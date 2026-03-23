import { useState } from "react";
import { savePR } from "../services/prService";
import type { PRPayload } from "../services/prService";

interface PRFormProps {
  exercises: string[];
  onPRSaved: (exercise: string, value: number) => void;
}

export default function PRForm({ exercises, onPRSaved }: PRFormProps) {
  // stores currently selected exercise
  const [selectedExercise, setSelectedExercise] = useState<string>(
    exercises[0] ?? "",
  );

  // stores input value as string
  const [prInput, setPrInput] = useState<string>("");

  const handleSetPR = async () => {
    const floatValue = parseFloat(prInput); // convert input to number

    if (isNaN(floatValue)) {
      alert("Please enter a valid number."); // validation
      return;
    }

    const payload: PRPayload = {
      exercise: selectedExercise,
      value: floatValue,
    };

    try {
      await savePR(payload); // send data to backend

      onPRSaved(selectedExercise, floatValue); // update parent component

      setPrInput(""); // clear input field
    } catch (error) {
      console.error("Error saving PR:", error);
      alert("Error saving PR to backend."); // error handling
    }
  };

  return (
    <div>
      <select
        aria-label="Select exercise"
        value={selectedExercise}
        onChange={(e) => setSelectedExercise(e.target.value)} // update selected exercise
      >
        {exercises.map((exercise) => (
          <option key={exercise} value={exercise}>
            {exercise} {/* display exercise name */}
          </option>
        ))}
      </select>

      <input
        type="number"
        step="any"
        value={prInput}
        onChange={(e) => setPrInput(e.target.value)} // update input state
        placeholder="Enter PR"
      />

      <button onClick={handleSetPR}>Save PR</button> {/* triggers save */}
    </div>
  );
}