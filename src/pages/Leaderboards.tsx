import { rankByStreak } from "../services/leaderboard.service";
import type { LeaderboardEntry } from "../models/leaderboard.model";

const SAMPLE_DATA: LeaderboardEntry[] = [
  { userID: 101, streak: 12, totalWorkouts: 54 },
  { userID: 202, streak: 8, totalWorkouts: 47 },
  { userID: 303, streak: 5, totalWorkouts: 39 },
];

function Leaderboards() {
  const rankedEntries = rankByStreak(SAMPLE_DATA);

  return (
    <main className="p-6">
      <h2 className="text-2xl font-bold">Leaderboards</h2>

      <table className="mt-4 min-w-full table-auto border-collapse">
        <thead>
          <tr className="text-left">
            <th className="px-2 py-1">Pos</th>
            <th className="px-2 py-1">User ID</th>
            <th className="px-2 py-1">Streak</th>
            <th className="px-2 py-1">Total Workouts</th>
          </tr>
        </thead>
        <tbody>
          {rankedEntries.map((entry) => (
            <tr key={entry.userID} className="odd:bg-slate-50">
              <td className="px-2 py-1">{entry.position}</td>
              <td className="px-2 py-1">{entry.userID}</td>
              <td className="px-2 py-1">{entry.streak}</td>
              <td className="px-2 py-1">{entry.totalWorkouts}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}

export default Leaderboards;
