import { useState } from "react";
import { savePR } from "../services/prService";
import type { PRPayload } from "../services/prService";

interface PRFormProps {
  exercises: string[];
  onPRSaved: (exercise: string, value: number) => void;
}

export default function PRForm({ exercises, onPRSaved }: PRFormProps) {
  const [selectedExercise, setSelectedExercise] =
    useState<string>(exercises[0] ?? "");

  const [prInput, setPrInput] = useState<string>("");

  const handleSetPR = async () => {
    const floatValue = parseFloat(prInput);

    if (isNaN(floatValue)) {
      alert("Please enter a valid number.");
      return;
    }

    const payload: PRPayload = {
      exercise: selectedExercise,
      value: floatValue,
    };

    try {
      await savePR(payload);

      onPRSaved(selectedExercise, floatValue);

      setPrInput("");
    } catch (error) {
      console.error("Error saving PR:", error);
      alert("Error saving PR to backend.");
    }
  };

  return (
    <div>
      <select
        aria-label="Select exercise"
        value={selectedExercise}
        onChange={(e) => setSelectedExercise(e.target.value)}
      >
        {exercises.map((exercise) => (
          <option key={exercise} value={exercise}>
            {exercise}
          </option>
        ))}
      </select>

      <input
        type="number"
        step="any"
        value={prInput}
        onChange={(e) => setPrInput(e.target.value)}
        placeholder="Enter PR"
      />

      <button onClick={handleSetPR}>
        Save PR
      </button>
    </div>
  );
}