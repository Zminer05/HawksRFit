/**
 * Rec events model module.
 * Defines the frontend contracts used by the Rec Updates screens.
 */

/**
 * Represents one recreation event entry for a specific time window.
 */
export interface RecEvent {
  id: string;
  title: string;
  description: string;
  start: string;
  end: string | null;
  location: string | null;
  sourceUrl: string;
}

/**
 * Represents the backend response envelope for weekly rec events.
 */
export interface RecEventsResponse {
  events: RecEvent[];
  stale: boolean;
  fetchedAt: string | null;
  weekStart: string;
  weekEnd: string;
  sourceUrl: string;
  error?: string;
}
