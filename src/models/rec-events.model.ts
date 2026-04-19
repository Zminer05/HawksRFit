export interface RecEvent {
  id: string;
  title: string;
  description: string;
  start: string;
  end: string | null;
  location: string | null;
  sourceUrl: string;
}

export interface RecEventsResponse {
  events: RecEvent[];
  stale: boolean;
  fetchedAt: string | null;
  weekStart: string;
  weekEnd: string;
  sourceUrl: string;
  error?: string;
}
