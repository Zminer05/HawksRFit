export type ThemeModeSetting = "LIGHT" | "DARK" | "SYSTEM";
export type WorkoutUnitSetting = "IMPERIAL" | "METRIC";
export type ProfileVisibilitySetting = "PUBLIC" | "FRIENDS" | "PRIVATE";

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

export interface FriendUser {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
}
