import { useState } from "react";
import PRForm from "./PRForm";

interface PRSectionProps {
  exercises: string[];
}

export default function PRSection({ exercises }: PRSectionProps) {
  const [prValues, setPrValues] = useState<Record<string, number>>({});

  const handlePRSaved = (exercise: string, value: number) => {
    setPrValues((prev) => ({
      ...prev,
      [exercise]: value,
    }));
  };

  return (
    <div>
      <h2>Personal Record</h2>

      <PRForm exercises={exercises} onPRSaved={handlePRSaved} />

      <div>
        <p>Current PR:</p>

        {Object.keys(prValues).length === 0 && <p>No record set</p>}

        {Object.entries(prValues).map(([exercise, value]) => (
          <p key={exercise}>
            {exercise}: {value}
          </p>
        ))}
      </div>
    </div>
  );
}
