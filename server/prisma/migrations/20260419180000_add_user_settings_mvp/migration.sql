-- Add optional profile fields for settings UX.
ALTER TABLE "User" ADD COLUMN "displayName" TEXT;
ALTER TABLE "User" ADD COLUMN "bio" TEXT;

-- Create table for persisted user settings/preferences.
CREATE TABLE "UserSettings" (
  "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
  "userId" INTEGER NOT NULL,
  "themeMode" TEXT NOT NULL DEFAULT 'DARK',
  "notificationsEmail" BOOLEAN NOT NULL DEFAULT true,
  "notificationsInApp" BOOLEAN NOT NULL DEFAULT true,
  "quietHoursEnabled" BOOLEAN NOT NULL DEFAULT false,
  "units" TEXT NOT NULL DEFAULT 'IMPERIAL',
  "defaultWorkoutSplit" TEXT NOT NULL DEFAULT 'Push/Pull/Legs',
  "profileVisibility" TEXT NOT NULL DEFAULT 'FRIENDS',
  "allowFriendRequests" BOOLEAN NOT NULL DEFAULT true,
  "showEmailOnLeaderboard" BOOLEAN NOT NULL DEFAULT false,
  "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "UserSettings_userId_fkey"
    FOREIGN KEY ("userId") REFERENCES "User" ("id")
    ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE UNIQUE INDEX "UserSettings_userId_key" ON "UserSettings"("userId");
