import type { LeaderboardEntry } from "../models/leaderboard.model.ts";

export async function fetchLeaderboard(
  userId: number,
): Promise<LeaderboardEntry[]> {
  const response = await fetch(
    `/api/leaderboards?userId=${userId}`,
  );
  if (!response.ok) {
    throw new Error("Failed to fetch leaderboard.");
  }
  return (await response.json()) as LeaderboardEntry[];
}
