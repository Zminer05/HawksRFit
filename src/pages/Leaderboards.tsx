import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  fetchLeaderboard,
  type LeaderboardCategory,
} from "../services/leaderboard.service";
import type { LeaderboardEntry } from "../models/leaderboard.model";

function Leaderboards() {
  const navigate = useNavigate();
  const [rankedEntries, setRankedEntries] = useState<LeaderboardEntry[]>([]);
  const [error, setError] = useState("");
  const [category, setCategory] = useState<LeaderboardCategory>("streak");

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
        setError("");
        const rows = await fetchLeaderboard(userId, category);
        setRankedEntries(rows);
      } catch {
        setError("Unable to load leaderboard right now.");
      }
    };

    loadLeaderboard();
  }, [navigate, category]);

  const getCategoryLabel = () => {
    switch (category) {
      case "benchPress":
        return "Bench Press";
      case "squat":
        return "Squat";
      case "deadlift":
        return "Deadlift";
      case "overheadPress":
        return "Overhead Press";
      case "totalWorkouts":
        return "Total Workouts";
      default:
        return "Streak";
    }
  };

  return (
    <main className="app-shell">
      <div className="app-container uncw-card p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="app-title">Leaderboards</h2>
            <p className="app-subtitle">
              Top users ranked by {getCategoryLabel().toLowerCase()}.
            </p>
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-[var(--uncw-text)]">
              Leaderboard Category
            </label>
            <select
              value={category}
              onChange={(event) =>
                setCategory(event.target.value as LeaderboardCategory)
              }
              className="rounded-lg border border-[var(--uncw-border)] bg-[var(--uncw-card-bg)] px-3 py-2 text-sm text-[var(--uncw-text)]"
            >
              <option value="benchPress">Bench Press</option>
              <option value="squat">Squat</option>
              <option value="deadlift">Deadlift</option>
              <option value="overheadPress">Overhead Press</option>
              <option value="streak">Streak</option>
              <option value="totalWorkouts">Total Workouts</option>
            </select>
          </div>
        </div>

        <div className="mt-6 overflow-x-auto rounded-xl border border-[var(--uncw-border)]">
          <table className="min-w-full table-auto border-collapse text-sm">
            <thead className="bg-[#003057] text-white">
              <tr className="text-left">
                <th className="px-3 py-2">Pos</th>
                <th className="px-3 py-2">Name</th>
                <th className="px-3 py-2">{getCategoryLabel()}</th>
              </tr>
            </thead>

            <tbody>
              {error && (
                <tr>
                  <td colSpan={3} className="px-3 py-4 text-red-600">
                    {error}
                  </td>
                </tr>
              )}

              {!error && rankedEntries.length === 0 && (
                <tr>
                  <td
                    colSpan={3}
                    className="px-3 py-4 text-[var(--uncw-text-muted)]"
                  >
                    No leaderboard data yet. Add friends and log workouts.
                  </td>
                </tr>
              )}

              {rankedEntries.map((entry) => (
                <tr
                  key={entry.userId}
                  className="odd:bg-[var(--uncw-surface-soft)] even:bg-[var(--uncw-card-bg)] hover:bg-[color-mix(in_srgb,var(--uncw-yellow)_18%,var(--uncw-surface-soft))]"
                >
                  <td className="px-3 py-2">{entry.position}</td>

                  <td className="px-3 py-2">
                    <p className="font-medium text-[var(--uncw-text)]">
                      {entry.name}
                    </p>
                    <p className="text-xs text-[var(--uncw-text-muted)]">
                      {entry.email}
                    </p>
                  </td>

                  <td className="px-3 py-2 font-semibold">
                    {entry.score ?? 0}
                  </td>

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