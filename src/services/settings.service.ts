import type {
  FriendUser,
  UserProfile,
  UserSettings,
} from "../models/settings.model";

const apiBaseUrl =
  (import.meta.env.VITE_API_BASE_URL as string | undefined) ?? "";
const apiPath = (path: string) => (apiBaseUrl ? `${apiBaseUrl}${path}` : path);

export async function fetchUserSettings(userId: number): Promise<UserSettings> {
  const response = await fetch(apiPath(`/api/users/${userId}/settings`));
  if (!response.ok) {
    throw new Error("Failed to load user settings.");
  }
  return (await response.json()) as UserSettings;
}

export async function updateUserSettings(
  userId: number,
  payload: Partial<
    Pick<
      UserSettings,
      | "themeMode"
      | "notificationsEmail"
      | "notificationsInApp"
      | "quietHoursEnabled"
      | "units"
      | "defaultWorkoutSplit"
      | "profileVisibility"
      | "allowFriendRequests"
      | "showEmailOnLeaderboard"
    >
  >,
): Promise<UserSettings> {
  const response = await fetch(apiPath(`/api/users/${userId}/settings`), {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!response.ok) {
    const body = (await response.json().catch(() => ({}))) as {
      error?: string;
    };
    throw new Error(body.error ?? "Failed to update settings.");
  }
  return (await response.json()) as UserSettings;
}

export async function updateUserProfile(
  userId: number,
  payload: Partial<
    Pick<
      UserProfile,
      "firstName" | "lastName" | "displayName" | "bio" | "email"
    >
  >,
): Promise<UserProfile> {
  const response = await fetch(apiPath(`/api/users/${userId}/profile`), {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!response.ok) {
    const body = (await response.json().catch(() => ({}))) as {
      error?: string;
    };
    throw new Error(body.error ?? "Failed to update profile.");
  }
  const body = (await response.json()) as { user: UserProfile };
  return body.user;
}

export async function fetchUserProfile(userId: number): Promise<UserProfile> {
  const response = await fetch(apiPath(`/api/users/${userId}/profile`));
  if (!response.ok) {
    const body = (await response.json().catch(() => ({}))) as {
      error?: string;
    };
    throw new Error(body.error ?? "Failed to load profile.");
  }
  const body = (await response.json()) as { user: UserProfile };
  return body.user;
}

export async function changeUserPassword(
  userId: number,
  currentPassword: string,
  newPassword: string,
  confirmPassword: string,
): Promise<void> {
  const response = await fetch(
    apiPath(`/api/users/${userId}/change-password`),
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ currentPassword, newPassword, confirmPassword }),
    },
  );
  if (!response.ok) {
    const body = (await response.json().catch(() => ({}))) as {
      error?: string;
    };
    throw new Error(body.error ?? "Failed to change password.");
  }
}

export async function fetchFriends(userId: number): Promise<FriendUser[]> {
  const response = await fetch(apiPath(`/api/friends?userId=${userId}`));
  if (!response.ok) {
    throw new Error("Failed to load friends.");
  }
  return (await response.json()) as FriendUser[];
}

export async function removeFriend(
  userId: number,
  friendId: number,
): Promise<void> {
  const response = await fetch(
    apiPath(`/api/friends/${friendId}?userId=${userId}`),
    { method: "DELETE" },
  );
  if (!response.ok) {
    const body = (await response.json().catch(() => ({}))) as {
      error?: string;
    };
    throw new Error(body.error ?? "Failed to remove friend.");
  }
}
