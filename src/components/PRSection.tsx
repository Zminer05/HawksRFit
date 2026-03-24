import { useState } from "react";
import PRForm from "./PRForm";

interface PRSectionProps {
  exercises: string[];
}

export default function PRSection({ exercises }: PRSectionProps) {
  // stores PR values as { exercise: value }
  const [prValues, setPrValues] = useState<Record<string, number>>({});

  const handlePRSaved = (exercise: string, value: number) => {
    /* In-session mirror of saved PRs; refresh-from-API can replace this later. */
    setPrValues((prev) => ({
      ...prev,
      [exercise]: value, // update specific exercise PR
    }));
  };

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-[#003057]">Personal Record</h2>

      {/* form to input PR */}
      <PRForm exercises={exercises} onPRSaved={handlePRSaved} />

      <div className="rounded-xl border border-[#B9DDE0] bg-white p-4">
        <p className="font-semibold text-[#003057]">Current PR:</p>

        {/* show message if no PRs yet */}
        {Object.keys(prValues).length === 0 && (
          <p className="mt-2 text-sm text-slate-600">No record set.</p>
        )}

        {/* display all PRs */}
        {Object.entries(prValues).map(([exercise, value]) => (
          <p key={exercise} className="mt-1 text-sm text-slate-700">
            {exercise}: {value}
          </p>
        ))}
      </div>
    </div>
  );
}
