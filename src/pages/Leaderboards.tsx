import { rankByStreak } from "../services/leaderboard.service";
import type { LeaderboardEntry } from "../models/leaderboard.model";

/* Placeholder until the API returns real rows; rankByStreak sorts by streak then assigns position. */
const SAMPLE_DATA: LeaderboardEntry[] = [
  { userID: 101, streak: 12, totalWorkouts: 54 },
  { userID: 202, streak: 8, totalWorkouts: 47 },
  { userID: 303, streak: 5, totalWorkouts: 39 },
];

function Leaderboards() {
  const rankedEntries = rankByStreak(SAMPLE_DATA);

  return (
    <main className="app-shell">
      <div className="app-container uncw-card p-8">
        <h2 className="app-title">Leaderboards</h2>
        <p className="app-subtitle">Top users ranked by workout streak.</p>

        <div className="mt-6 overflow-x-auto rounded-xl border border-[#B9DDE0]">
          <table className="min-w-full table-auto border-collapse text-sm">
            <thead className="bg-[#003057] text-white">
              <tr className="text-left">
                <th className="px-3 py-2">Pos</th>
                <th className="px-3 py-2">User ID</th>
                <th className="px-3 py-2">Streak</th>
                <th className="px-3 py-2">Total Workouts</th>
              </tr>
            </thead>
            <tbody>
              {rankedEntries.map((entry) => (
                <tr
                  key={entry.userID}
                  className="odd:bg-[#F4F9FB] even:bg-white hover:bg-[#FFF7DC]"
                >
                  <td className="px-3 py-2">{entry.position}</td>
                  <td className="px-3 py-2">{entry.userID}</td>
                  <td className="px-3 py-2">{entry.streak}</td>
                  <td className="px-3 py-2">{entry.totalWorkouts}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}

export default Leaderboards;
