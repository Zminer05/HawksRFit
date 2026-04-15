import { useEffect, useState } from "react";

/**
 * WorkoutExercise
 * ----------------
 * Represents an exercise stored inside a saved workout.
 */
type WorkoutExercise = {
  id: number;
  muscleGroup: string;
  exerciseName: string;
  equipment: string;
  sets: string;
  reps: string;
};

/**
 * Workout
 * --------
 * Represents a saved workout returned from the backend.
 */
type Workout = {
  id: number;
  name: string;
  createdAt: string;
  exercises: WorkoutExercise[];
};

/**
 * Workouts Component
 * -------------------
 * Fetches all saved workouts from the backend and displays them.
 *
 * Responsibilities:
 * - Requests saved workouts from the backend API
 * - Displays loading and empty states
 * - Renders each workout with its exercises
 */
function Workouts() {
  /**
   * State: workouts
   * ----------------
   * Stores all workouts returned from the backend.
   */
  const [workouts, setWorkouts] = useState<Workout[]>([]);

  /**
   * State: loading
   * ---------------
   * Tracks whether workouts are currently being fetched.
   */
  const [loading, setLoading] = useState(true);

  /**
   * State: error
   * -------------
   * Stores an error message if the fetch fails.
   */
  const [error, setError] = useState("");

  /**
   * Fetch saved workouts when the page loads.
   */
  useEffect(() => {
    const fetchWorkouts = async () => {
      try {
        const rawUserId = localStorage.getItem("userId");
        const userId = rawUserId ? Number.parseInt(rawUserId, 10) : Number.NaN;
        const query = Number.isFinite(userId) ? `?userId=${userId}` : "";
        const response = await fetch(
          `http://localhost:3000/api/workouts${query}`,
        );

        if (!response.ok) {
          throw new Error("Failed to fetch workouts.");
        }

        const data = await response.json();
        setWorkouts(data);
      } catch (err) {
        console.error("Error fetching workouts:", err);
        setError("Unable to load workouts.");
      } finally {
        setLoading(false);
      }
    };

    fetchWorkouts();
  }, []);

  return (
    <main className="app-shell">
      <div className="app-container uncw-card p-8">
        <h2 className="app-title">Workouts</h2>
        <p className="app-subtitle">View all saved workouts.</p>

        {loading && <p className="mt-6 text-gray-600">Loading workouts...</p>}

        {!loading && error && <p className="mt-6 text-red-600">{error}</p>}

        {!loading && !error && workouts.length === 0 && (
          <p className="mt-6 text-gray-600">No workouts saved yet.</p>
        )}

        {!loading && !error && workouts.length > 0 && (
          <div className="mt-8 space-y-6">
            {workouts.map((workout) => (
              <div
                key={workout.id}
                className="rounded-xl border border-gray-300 bg-white p-6 shadow"
              >
                <h3 className="text-2xl font-bold text-[var(--uncw-teal)]">
                  {workout.name}
                </h3>

                <p className="mb-4 text-sm text-gray-500">
                  Created: {new Date(workout.createdAt).toLocaleString()}
                </p>

                <div className="space-y-3">
                  {workout.exercises.map((exercise) => (
                    <div
                      key={exercise.id}
                      className="rounded-lg border border-gray-200 bg-gray-50 p-4"
                    >
                      <p className="font-semibold text-[#003057]">
                        {exercise.exerciseName}
                      </p>
                      <p className="text-sm text-gray-600">
                        Muscle Group: {exercise.muscleGroup}
                      </p>
                      <p className="text-sm text-gray-600">
                        Equipment: {exercise.equipment}
                      </p>
                      <p className="text-sm text-gray-700">
                        {exercise.sets} sets x {exercise.reps} reps
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}

export default Workouts;
