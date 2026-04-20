import type {
  FriendUser,
  UserProfile,
  UserSettings,
} from "../models/settings.model";

/**
 * Settings service module.
 * Centralizes typed API calls for profile, preferences,
 * password, and social settings operations.
 */
const apiBaseUrl =
  (import.meta.env.VITE_API_BASE_URL as string | undefined) ?? "";
const apiPath = (path: string) => (apiBaseUrl ? `${apiBaseUrl}${path}` : path);

/**
 * Loads persisted settings for a specific user.
 *
 * @param userId - Authenticated user identifier.
 * @returns Promise resolving to the user's settings object.
 * @throws {Error} When the settings endpoint fails.
 */
export async function fetchUserSettings(userId: number): Promise<UserSettings> {
  const response = await fetch(apiPath(`/api/users/${userId}/settings`));
  if (!response.ok) {
    throw new Error("Failed to load user settings.");
  }
  return (await response.json()) as UserSettings;
}

/**
 * Updates one or more user settings fields.
 *
 * @param userId - Authenticated user identifier.
 * @param payload - Partial settings patch payload.
 * @returns Promise resolving to the updated settings object.
 * @throws {Error} When validation fails or the API returns an error.
 */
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

/**
 * Updates editable profile fields for the current user.
 *
 * @param userId - Authenticated user identifier.
 * @param payload - Partial profile patch payload.
 * @returns Promise resolving to the updated profile.
 * @throws {Error} When profile validation or persistence fails.
 */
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

/**
 * Loads public/editable profile details for a specific user.
 *
 * @param userId - Authenticated user identifier.
 * @returns Promise resolving to profile fields used by settings/profile pages.
 * @throws {Error} When the profile endpoint fails.
 */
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

/**
 * Changes a user's password after backend validation.
 *
 * @param userId - Authenticated user identifier.
 * @param currentPassword - Existing password for verification.
 * @param newPassword - New password candidate.
 * @param confirmPassword - Confirmation for new password.
 * @returns Promise that resolves when password update succeeds.
 * @throws {Error} When validation fails or update is rejected.
 */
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

/**
 * Retrieves the current user's friends list.
 *
 * @param userId - Authenticated user identifier.
 * @returns Promise resolving to friend user rows.
 * @throws {Error} When the friends endpoint fails.
 */
export async function fetchFriends(userId: number): Promise<FriendUser[]> {
  const response = await fetch(apiPath(`/api/friends?userId=${userId}`));
  if (!response.ok) {
    throw new Error("Failed to load friends.");
  }
  return (await response.json()) as FriendUser[];
}

/**
 * Removes a friend relationship for the current user.
 *
 * @param userId - Authenticated user identifier.
 * @param friendId - Friend user identifier to remove.
 * @returns Promise that resolves when removal completes.
 * @throws {Error} When deletion fails or friend relationship is not found.
 */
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
