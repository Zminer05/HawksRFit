-- Purpose:
--   Add auth-related User columns in SQLite without rebuilding the table.
--
-- Parameters / Inputs:
--   Uses existing "User" rows and optionally legacy "name" values as source data.
--
-- Return / Output:
--   Mutates schema by adding firstName, lastName, and passwordHash columns with defaults.
--   Preserves existing rows and backfills firstName when legacy "name" is present.
--
-- Exceptions / Failure modes:
--   Fails if "User" table does not exist, columns already exist, or DB is locked.
--   Transactional behavior depends on Prisma migration runner/SQLite context.

ALTER TABLE "User" ADD COLUMN "firstName" TEXT NOT NULL DEFAULT 'User';
ALTER TABLE "User" ADD COLUMN "lastName" TEXT NOT NULL DEFAULT 'User';
ALTER TABLE "User" ADD COLUMN "passwordHash" TEXT NOT NULL DEFAULT '';

-- Prefer display name when present (single-field legacy `name`).
UPDATE "User"
SET
  "firstName" = COALESCE(NULLIF(TRIM("name"), ''), "firstName"),
  "lastName" = "lastName"
WHERE "name" IS NOT NULL AND TRIM("name") != '';
