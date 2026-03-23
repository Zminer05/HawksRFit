import { useState } from "react";
import PRForm from "./PRForm";

interface PRSectionProps {
  exercises: string[];
}

export default function PRSection({ exercises }: PRSectionProps) {
  // stores PR values as { exercise: value }
  const [prValues, setPrValues] = useState<Record<string, number>>({});

  const handlePRSaved = (exercise: string, value: number) => {
    setPrValues((prev) => ({
      ...prev,
      [exercise]: value, // update specific exercise PR
    }));
  };

  return (
    <div>
      <h2>Personal Record</h2>

      {/* form to input PR */}
      <PRForm exercises={exercises} onPRSaved={handlePRSaved} />

      <div>
        <p>Current PR:</p>

        {/* show message if no PRs yet */}
        {Object.keys(prValues).length === 0 && <p>No record set</p>}

        {/* display all PRs */}
        {Object.entries(prValues).map(([exercise, value]) => (
          <p key={exercise}>
            {exercise}: {value}
          </p>
        ))}
      </div>
    </div>
  );
}
