export interface PRPayload {
  exercise: string;
  value: number;
}

export async function savePR(payload: PRPayload) {
  const response = await fetch("/api/pr", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error("Failed to save PR");
  }

  return response.json();
}
