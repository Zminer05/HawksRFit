import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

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
 * Fetches the logged-in user's saved workouts from the backend and displays them.
 *
 * Responsibilities:
 * - Redirects to /login if the user is not authenticated
 * - Requests saved workouts from the backend API filtered by userId
 * - Displays loading and empty states
 * - Renders each workout with its exercises
 */
function Workouts() {
  const navigate = useNavigate();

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
   * Redirect to login if not authenticated, then fetch the user's saved workouts.
   */
  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
    const rawUserId = localStorage.getItem("userId");
    const userId = rawUserId ? Number.parseInt(rawUserId, 10) : Number.NaN;

    if (!isLoggedIn || !Number.isFinite(userId)) {
      navigate("/login");
      return;
    }

    const fetchWorkouts = async () => {
      try {
        const response = await fetch(`/api/workouts?userId=${userId}`);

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
  }, [navigate]);

  return (
    <main className="app-shell">
      <div className="app-container uncw-card p-8">
        <h2 className="app-title">Workouts</h2>
        <p className="app-subtitle">View all saved workouts.</p>

        {loading && (
          <p className="mt-6 text-[var(--uncw-text-muted)]">
            Loading workouts...
          </p>
        )}

        {!loading && error && <p className="mt-6 text-red-600">{error}</p>}

        {!loading && !error && workouts.length === 0 && (
          <p className="mt-6 text-[var(--uncw-text-muted)]">
            No workouts saved yet.
          </p>
        )}

        {!loading && !error && workouts.length > 0 && (
          <div className="mt-8 space-y-6">
            {workouts.map((workout) => (
              <div
                key={workout.id}
                className="rounded-xl border border-[var(--uncw-card-border)] bg-[var(--uncw-card-bg)] p-6 shadow"
              >
                <h3 className="text-2xl font-bold text-[var(--uncw-teal)]">
                  {workout.name}
                </h3>

                <p className="mb-4 text-sm text-[var(--uncw-text-muted)]">
                  Created: {new Date(workout.createdAt).toLocaleString()}
                </p>

                <div className="space-y-3">
                  {workout.exercises.map((exercise) => (
                    <div
                      key={exercise.id}
                      className="rounded-lg border border-[var(--uncw-border)] bg-[var(--uncw-surface-soft)] p-4"
                    >
                      <p className="font-semibold text-[var(--uncw-text)]">
                        {exercise.exerciseName}
                      </p>
                      <p className="text-sm text-[var(--uncw-text-muted)]">
                        Muscle Group: {exercise.muscleGroup}
                      </p>
                      <p className="text-sm text-[var(--uncw-text-muted)]">
                        Equipment: {exercise.equipment}
                      </p>
                      <p className="text-sm text-[var(--uncw-text)]">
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
