import { useEffect, useState } from "react";

/**
 * Type for a workout returned from backend
 */
type Workout = {
  id: number;
  name: string;
  createdAt: string;
  exercises: {
    id: number;
    muscleGroup: string;
    exerciseName: string;
    equipment: string;
    sets: string;
    reps: string;
  }[];
};

function Equipment() {
  const [workouts, setWorkouts] = useState<Workout[]>([]);
  const [loading, setLoading] = useState(true);

  /**
   * Fetch workouts from backend
   */
  useEffect(() => {
    const fetchWorkouts = async () => {
      try {
        const res = await fetch("http://localhost:3000/api/workouts");
        const data = await res.json();
        setWorkouts(data);
      } catch (error) {
        console.error("Error fetching workouts:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchWorkouts();
  }, []);

  return (
    <main className="app-shell">
      <div className="app-container uncw-card p-8">
        <h2 className="app-title">Today's Workouts</h2>
        <p className="app-subtitle">Saved workouts from the database</p>

        {loading ? (
          <p>Loading...</p>
        ) : workouts.length === 0 ? (
          <p>No workouts saved yet.</p>
        ) : (
          <div className="mt-6 space-y-6">
            {workouts.map((workout) => (
              <div key={workout.id} className="border p-4 rounded-lg bg-white">
                <h3 className="text-xl font-bold text-teal-600">
                  {workout.name}
                </h3>

                <p className="text-sm text-gray-500 mb-3">
                  {new Date(workout.createdAt).toLocaleString()}
                </p>

                <div className="space-y-2">
                  {workout.exercises.map((ex) => (
                    <div key={ex.id} className="text-sm border-b pb-2">
                      <p className="font-semibold">
                        {ex.exerciseName} ({ex.muscleGroup})
                      </p>
                      <p>{ex.equipment}</p>
                      <p>
                        {ex.sets} sets x {ex.reps} reps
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

export default Equipment;
