-- Add auth columns without dropping existing User rows (SQLite).
-- Existing users get placeholder values; they should re-register or reset password in a real flow.

ALTER TABLE "User" ADD COLUMN "firstName" TEXT NOT NULL DEFAULT 'User';
ALTER TABLE "User" ADD COLUMN "lastName" TEXT NOT NULL DEFAULT 'User';
ALTER TABLE "User" ADD COLUMN "passwordHash" TEXT NOT NULL DEFAULT '';

-- Prefer display name when present (single-field legacy `name`).
UPDATE "User"
SET
  "firstName" = COALESCE(NULLIF(TRIM("name"), ''), "firstName"),
  "lastName" = "lastName"
WHERE "name" IS NOT NULL AND TRIM("name") != '';
