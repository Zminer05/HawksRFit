import type { RecEventsResponse } from "../models/rec-events.model";

const apiBaseUrl =
  (import.meta.env.VITE_API_BASE_URL as string | undefined) ?? "";
const apiPath = (path: string) => (apiBaseUrl ? `${apiBaseUrl}${path}` : path);

export async function fetchRecEvents(
  weekOffset = 0,
): Promise<RecEventsResponse> {
  const response = await fetch(apiPath(`/api/rec-events?weekOffset=${weekOffset}`));
  if (!response.ok) {
    const body = (await response.json().catch(() => ({}))) as { error?: string };
    throw new Error(body.error ?? "Failed to load recreation events.");
  }

  return (await response.json()) as RecEventsResponse;
}
