import WorkoutCreatorSelectionScreen from "./WorkoutCreatorSelectionScreen";

/* Entry point for per-muscle workout flows; navigation lives inside WorkoutCreatorSelectionScreen. */
function WorkoutSplit() {
  return (
    <main className="app-shell">
      <div className="app-container uncw-card p-8">
        <h2 className="app-title">Workout Split</h2>
        <p className="app-subtitle">Plan your weekly routine.</p>
        <h1 className="mt-6 text-center text-xl font-bold text-[var(--uncw-text)]">
          Select Muscle Groups
        </h1>
        <WorkoutCreatorSelectionScreen />
      </div>
    </main>
  );
}

export default WorkoutSplit;
