import type { Facility } from "../models/facility.model.ts";

export async function getFacilityCounts(): Promise<Facility[]> {
  // The frontend calls our own backend route so the real API key
  // stays on the server instead of being exposed in browser code.
  const response = await fetch("/api/facility-counts");

  if (!response.ok) {
    throw new Error(`Failed to fetch facility data: ${response.status}`);
  }

  return (await response.json()) as Facility[];
}
