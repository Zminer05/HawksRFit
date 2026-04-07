/**
 * PR Service
 * ----------
 * Provides functions for saving and retrieving personal record (PR) data
 * from the backend API.
 *
 * Responsibilities:
 * - Define the data structures used for PR requests and responses
 * - Send new PR data to the backend
 * - Fetch saved PR data for a specific user
 */

/**
 * PRPayload
 * ---------
 * Represents the data sent to the backend when saving a PR.
 *
 * Properties:
 * - exercise: string
 *   Name of the exercise for the PR
 * - value: number
 *   PR value entered by the user
 * - userId: number
 *   Identifier of the user who owns the PR
 */
export interface PRPayload {
  exercise: string;
  value: number;
  userId: number;
}

/**
 * PRRecord
 * --------
 * Represents a PR record returned from the backend.
 *
 * Properties:
 * - id: number
 *   Unique identifier for the PR record
 * - exercise: string
 *   Name of the exercise
 * - value: number
 *   Recorded PR value
 * - userId: number
 *   Identifier of the user who owns the PR
 */
export interface PRRecord {
  id: number;
  exercise: string;
  value: number;
  userId: number;
}

const apiBaseUrl =
  (import.meta.env.VITE_API_BASE_URL as string | undefined) ?? "";
// Build the PR endpoint once so reads and writes use the same backend base URL.
const prUrl = apiBaseUrl ? `${apiBaseUrl}/api/pr` : "/api/pr";
/**
 * savePR
 * ------
 * Sends a new PR entry to the backend for storage.
 *
 * Parameters:
 * - payload: PRPayload
 *   The PR data to save
 *
 * Returns:
 * - Promise<PRRecord>
 *   The saved PR record returned by the backend
 *
 * Exceptions:
 * - Throws an error if the save request fails
 */
export async function savePR(payload: PRPayload) {
  const response = await fetch(prUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error("Failed to save PR");
  }

  return (await response.json()) as PRRecord;
}

/**
 * getPRs
 * ------
 * Fetches all PR records for a specific user.
 *
 * Parameters:
 * - userId: number
 *   Identifier of the user whose PRs should be retrieved
 *
 * Returns:
 * - Promise<PRRecord[]>
 *   A list of PR records for the user
 *
 * Exceptions:
 * - Throws an error if the fetch request fails
 */
export async function getPRs(userId: number) {
  const response = await fetch(`${prUrl}?userId=${userId}`);

  if (!response.ok) {
    throw new Error("Failed to fetch PRs");
  }

  return (await response.json()) as PRRecord[];
}
