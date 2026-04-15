import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { fetchLeaderboard } from "../services/leaderboard.service";
import type { LeaderboardEntry } from "../models/leaderboard.model";

function Leaderboards() {
  const navigate = useNavigate();
  const [rankedEntries, setRankedEntries] = useState<LeaderboardEntry[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
    const rawUserId = localStorage.getItem("userId");
    const userId = rawUserId ? Number.parseInt(rawUserId, 10) : Number.NaN;

    if (!isLoggedIn || !Number.isFinite(userId)) {
      navigate("/login");
      return;
    }

    const loadLeaderboard = async () => {
      try {
        const rows = await fetchLeaderboard(userId);
        setRankedEntries(rows);
      } catch {
        setError("Unable to load leaderboard right now.");
      }
    };

    loadLeaderboard();
  }, [navigate]);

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
                <th className="px-3 py-2">Name</th>
                <th className="px-3 py-2">Streak</th>
                <th className="px-3 py-2">Total Workouts</th>
              </tr>
            </thead>
            <tbody>
              {error && (
                <tr>
                  <td colSpan={4} className="px-3 py-4 text-red-600">
                    {error}
                  </td>
                </tr>
              )}
              {!error && rankedEntries.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-3 py-4 text-slate-600">
                    No leaderboard data yet. Add friends and log workouts.
                  </td>
                </tr>
              )}
              {rankedEntries.map((entry) => (
                <tr
                  key={entry.userId}
                  className="odd:bg-[#F4F9FB] even:bg-white hover:bg-[#FFF7DC]"
                >
                  <td className="px-3 py-2">{entry.position}</td>
                  <td className="px-3 py-2">
                    <p className="font-medium text-[#003057]">{entry.name}</p>
                    <p className="text-xs text-slate-500">{entry.email}</p>
                  </td>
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
