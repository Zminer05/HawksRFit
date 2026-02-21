// the underscore signifies that it is a private variable
class LeaderboardEntry {
  private _streak: number;
  private _position: number;
  private _totalWorkouts: number;

  // userID is readonly (like ssn in Employee)
  readonly userID: number;

  constructor(
    userID: number,
    streak: number,
    position: number,
    totalWorkouts: number,
  ) {
    this.userID = userID;
    this._streak = streak;
    this._position = position;
    this._totalWorkouts = totalWorkouts;
  }

  get streak(): number {
    return this._streak;
  }

  set streak(value: number) {
    this._streak = value;
  }

  get position(): number {
    return this._position;
  }

  set position(value: number) {
    this._position = value;
  }

  get totalWorkouts(): number {
    return this._totalWorkouts;
  }

  set totalWorkouts(value: number) {
    this._totalWorkouts = value;
  }
}

// A sample list of leaderboard entries to play with.
let SAMPLE_LEADERBOARD: LeaderboardEntry[] = [
  new LeaderboardEntry(101, 12, 1, 54),
  new LeaderboardEntry(202, 8, 2, 47),
  new LeaderboardEntry(303, 5, 3, 39),
];

function Leaderboards() {
  // Show the sample list for now; replace with API call later
  const entries = SAMPLE_LEADERBOARD;

  return (
    <main className="p-6">
      <h2 className="text-2xl font-bold">Leaderboards</h2>
      <p className="mt-2 text-slate-600">Track top performances.</p>

      <div className="mt-4">
        <table className="min-w-full table-auto border-collapse">
          <thead>
            <tr className="text-left">
              <th className="px-2 py-1">Pos</th>
              <th className="px-2 py-1">User ID</th>
              <th className="px-2 py-1">Streak</th>
              <th className="px-2 py-1">Total Workouts</th>
            </tr>
          </thead>
          <tbody>
            {entries.map((e) => (
              <tr key={e.userID} className="odd:bg-slate-50">
                <td className="px-2 py-1">{e.position}</td>
                <td className="px-2 py-1">{e.userID}</td>
                <td className="px-2 py-1">{e.streak}</td>
                <td className="px-2 py-1">{e.totalWorkouts}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}

export default Leaderboards;
