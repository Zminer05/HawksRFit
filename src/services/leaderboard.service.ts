import type { LeaderboardEntry } from "../models/leaderboard.model.ts";

// TO DO

// Sort by streak, then assign position based on index in sorted array
export function rankByStreak(
  entries: LeaderboardEntry[]
) {
  return entries
    .sort((a, b) => b.streak - a.streak)
    .map((entry, index) => ({
      ...entry,
      position: index + 1,
    }));
}