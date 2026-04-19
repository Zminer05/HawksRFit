/**
 * Settings model module.
 * Defines shared frontend types for account settings,
 * profile data, and social relationships.
 */

export type ThemeModeSetting = "LIGHT" | "DARK" | "SYSTEM";
export type WorkoutUnitSetting = "IMPERIAL" | "METRIC";
export type ProfileVisibilitySetting = "PUBLIC" | "FRIENDS" | "PRIVATE";

/**
 * Persisted user settings fields returned by the backend.
 */
export interface UserSettings {
  id: number;
  userId: number;
  themeMode: ThemeModeSetting;
  notificationsEmail: boolean;
  notificationsInApp: boolean;
  quietHoursEnabled: boolean;
  units: WorkoutUnitSetting;
  defaultWorkoutSplit: string;
  profileVisibility: ProfileVisibilitySetting;
  allowFriendRequests: boolean;
  showEmailOnLeaderboard: boolean;
  createdAt: string;
  updatedAt: string;
}

/**
 * Editable user profile payload used in profile/settings flows.
 */
export interface UserProfile {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  role: "USER" | "ADMIN";
  profileImage: string | null;
  displayName: string | null;
  bio: string | null;
}

/**
 * Friend row used across settings and friends pages.
 */
export interface FriendUser {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
}
