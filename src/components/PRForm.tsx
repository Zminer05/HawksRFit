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
    /* Persist first; only then update parent state so the list matches the server. */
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
    <div className="flex flex-wrap items-center gap-3">
      <select
        aria-label="Select exercise"
        value={selectedExercise}
        onChange={(e) => setSelectedExercise(e.target.value)} // update selected exercise
        className="rounded-xl border border-[#B9DDE0] bg-white px-3 py-2 text-sm text-slate-800 outline-none focus:border-[#008F9C] focus:ring-4 focus:ring-[#D9EEF0]"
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
        className="rounded-xl border border-[#B9DDE0] bg-white px-3 py-2 text-sm text-slate-800 outline-none focus:border-[#008F9C] focus:ring-4 focus:ring-[#D9EEF0]"
      />

      <button className="uncw-btn-primary" onClick={handleSetPR}>
        Save PR
      </button>
    </div>
  );
}
