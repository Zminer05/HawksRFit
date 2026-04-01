// payload type for PR data
export interface PRPayload {
  exercise: string;
  value: number;
}

const apiBaseUrl =
  (import.meta.env.VITE_API_BASE_URL as string | undefined) ?? "";

// sends PR data to backend API
export async function savePR(payload: PRPayload) {
  const response = await fetch(
    apiBaseUrl ? `${apiBaseUrl}/api/pr` : "/api/pr",
    {
      method: "POST", // HTTP POST request
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload), // convert payload to JSON
    },
  );

  if (!response.ok) {
    throw new Error("Failed to save PR"); // error if request fails
  }

  return response.json(); // return response data
}
