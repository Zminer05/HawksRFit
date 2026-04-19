import type { RecEventsResponse } from "../models/rec-events.model";

/**
 * Rec events service module.
 * Provides typed helpers for loading UNCW recreation events
 * from the backend API.
 */
const apiBaseUrl =
  (import.meta.env.VITE_API_BASE_URL as string | undefined) ?? "";
const apiPath = (path: string) => (apiBaseUrl ? `${apiBaseUrl}${path}` : path);

/**
 * Fetches recreation events for a given week offset.
 *
 * @param weekOffset - Number of weeks from the current week.
 * 0 = current week, positive = future weeks, negative = past weeks.
 * @returns Promise resolving to the normalized rec-events payload.
 * @throws {Error} When the API request fails or returns a non-OK response.
 */
export async function fetchRecEvents(
  weekOffset = 0,
): Promise<RecEventsResponse> {
  const response = await fetch(
    apiPath(`/api/rec-events?weekOffset=${weekOffset}`),
  );
  if (!response.ok) {
    const body = (await response.json().catch(() => ({}))) as {
      error?: string;
    };
    throw new Error(body.error ?? "Failed to load recreation events.");
  }

  return (await response.json()) as RecEventsResponse;
}
