/**
 * PRSection Component
 * -------------------
 * Displays the user's personal record (PR) section, including
 * the form for adding new PRs and the list of saved PR values.
 *
 * Responsibilities:
 * - Fetch saved PRs for the current user
 * - Store PR values by exercise
 * - Update displayed PRs after a new PR is saved
 * - Render the PRForm for submitting new PRs
 */

/**
 * PRSectionProps
 * --------------
 * Defines the props required by the PRSection component.
 *
 * Properties:
 * - exercises: string[]
 *   List of exercise names available for PR tracking
 * - userId: number
 *   Identifier of the user whose PRs are displayed
 */
import { useEffect, useState } from "react";
import PRForm from "./PRForm";
import { getPRs } from "../services/prService";

interface PRSectionProps {
  exercises: string[];
  userId: number;
}

/**
 * PRSection
 * ---------
 * Main component for displaying and managing a user's PR data.
 */
export default function PRSection({ exercises, userId }: PRSectionProps) {
  /**
   * State: prValues
   * ---------------
   * Stores the user's PR values keyed by exercise name.
   */
  const [prValues, setPrValues] = useState<Record<string, number>>({});

  /**
   * State: loading
   * --------------
   * Tracks whether PR data is currently being loaded.
   */
  const [loading, setLoading] = useState(true);

  /**
   * handlePRSaved
   * -------------
   * Updates the local PR state after a new PR is successfully saved.
   *
   * Parameters:
   * - exercise: string
   *   Name of the exercise whose PR was saved
   * - value: number
   *   Saved PR value
   *
   * Returns:
   * - void
   *
   * Exceptions:
   * - None
   */
  const handlePRSaved = (exercise: string, value: number) => {
    setPrValues((prev) => ({
      ...prev,
      [exercise]: value,
    }));
  };

  /**
   * Effect: Load PRs
   * ----------------
   * Fetches all saved PRs for the current user when the component loads
   * or when the userId changes.
   */
  useEffect(() => {
    async function loadPRs() {
      try {
        const data = await getPRs(userId);

        const mapped: Record<string, number> = {};
        for (const pr of data) {
          mapped[pr.exercise] = pr.value;
        }

        setPrValues(mapped);
      } catch (error) {
        console.error("Error loading PRs:", error);
      } finally {
        setLoading(false);
      }
    }

    loadPRs();
  }, [userId]);

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-[var(--uncw-text)]">
        Personal Record
      </h2>

      {/* Form for submitting a new PR */}
      <PRForm exercises={exercises} userId={userId} onPRSaved={handlePRSaved} />

      {/* Display saved PR values */}
      <div className="rounded-xl border border-[var(--uncw-card-border)] bg-[var(--uncw-card-bg)] p-4">
        <p className="font-semibold text-[var(--uncw-text)]">Current PR:</p>

        {loading && (
          <p className="mt-2 text-sm text-[var(--uncw-text-muted)]">
            Loading...
          </p>
        )}

        {!loading && Object.keys(prValues).length === 0 && (
          <p className="mt-2 text-sm text-[var(--uncw-text-muted)]">
            No record set.
          </p>
        )}

        {!loading &&
          Object.entries(prValues).map(([exercise, value]) => (
            <p
              key={exercise}
              className="mt-1 text-sm text-[var(--uncw-text-muted)]"
            >
              {exercise}: {value}
            </p>
          ))}
      </div>
    </div>
  );
}
