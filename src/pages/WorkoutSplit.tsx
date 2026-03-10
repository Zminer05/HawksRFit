import WorkoutCreatorSelectionScreen from "../components/WorkoutCreatorSelectionScreen";
function WorkoutSplit() {
  return (
    <main className="p-6">
      <h2 className="text-2xl font-bold">Workout Split</h2>
      <p className="mt-2 text-slate-600">Plan your weekly routine.</p>
      <h1 className="text-xl font-semibold mt-6">Select Muscle Groups</h1>
      <WorkoutCreatorSelectionScreen />
    </main>
  );
}

export default WorkoutSplit;
