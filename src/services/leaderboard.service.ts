import type { LeaderboardEntry } from "../models/leaderboard.model.ts";

export type LeaderboardCategory =
  | "benchPress"
  | "squat"
  | "deadlift"
  | "overheadPress"
  | "streak"
  | "totalWorkouts";

export async function fetchLeaderboard(
  userId: number,
  category: LeaderboardCategory,
): Promise<LeaderboardEntry[]> {
  const response = await fetch(
    `/api/leaderboards?userId=${userId}&category=${category}`,
  );

  if (!response.ok) {
    throw new Error("Failed to fetch leaderboard.");
  }

  return (await response.json()) as LeaderboardEntry[];
}
