/**
 * Server (Backend API)
 * --------------------
 * Main Express server handling:
 * - PR (Personal Record) storage and retrieval
 * - Profile image upload and retrieval
 * - Machine reports (temporary in-memory storage)
 * - Leaderboards
 * - External facility data API
 *
 * Uses:
 * - Prisma for database access
 * - Multer for file uploads
 */

import express, {
  type NextFunction,
  type Request,
  type Response,
} from "express";
import cors from "cors";
import "dotenv/config";
import bcrypt from "bcrypt";
import multer from "multer";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";
import { PrismaClient } from "@prisma/client";
import { profile } from "console";

/**
 * Fix for __dirname in ES modules
 */
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * Prisma client for database operations
 */
export const prisma = new PrismaClient();

/**
 * Initialize Express app
 */
const app = express();
const port = Number(process.env.PORT ?? 3000);

// `type` imports are erased at compile time and are only used for TypeScript checking.
type RequestWithFile = Request & {
  file?: Express.Multer.File;
};

// These aliases make Multer's callback signatures explicit so strict TS does not infer `any`.
type DestinationCallback = (error: Error | null, destination: string) => void;
type FilenameCallback = (error: Error | null, filename: string) => void;

/**
 * Middleware
 */
app.use(cors());
app.use(express.json());

const SALT_ROUNDS = 12;

/**
 * Checks whether a password includes at least one special character.
 *
 * Parameters:
 * - value: string
 *   Password text to inspect
 *
 * Returns:
 * - boolean
 *   True when the password contains at least one special character
 *
 * Exceptions:
 * - None
 */
const hasSpecialCharacter = (value: string) =>
  /[!@#$%^&*(),.?":{}|<>]/.test(value);

/**
 * Validates password strength requirements for account creation.
 *
 * Parameters:
 * - password: string
 *   Raw password submitted by the user
 *
 * Returns:
 * - string
 *   Empty string when valid, otherwise a user-facing validation message
 *
 * Exceptions:
 * - None
 */
const validatePassword = (password: string) => {
  if (password.length < 12) {
    return "Password must be at least 12 characters long.";
  }
  if (!/\d/.test(password)) {
    return "Password must include at least one number.";
  }
  if (!hasSpecialCharacter(password)) {
    return "Password must include at least one special character.";
  }
  return "";
};

const normalizeUncwEmail = (value: string) => {
  const trimmed = value.toLowerCase().trim();
  if (!trimmed) return null;
  if (trimmed.includes("@")) {
    if (!trimmed.endsWith("@uncw.edu")) return null;
    const [localPart] = trimmed.split("@");
    return localPart ? trimmed : null;
  }
  return `${trimmed}@uncw.edu`;
};

const toDateKey = (value: Date) => value.toISOString().slice(0, 10);

const previousDateKey = (dateKey: string) => {
  const date = new Date(`${dateKey}T00:00:00.000Z`);
  date.setUTCDate(date.getUTCDate() - 1);
  return toDateKey(date);
};

const computeCurrentStreak = (workoutDates: Date[]) => {
  if (workoutDates.length === 0) return 0;

  const uniqueDays = Array.from(new Set(workoutDates.map(toDateKey))).sort();
  let streak = 1;
  let cursor = uniqueDays[uniqueDays.length - 1];

  while (uniqueDays.includes(previousDateKey(cursor))) {
    streak += 1;
    cursor = previousDateKey(cursor);
  }

  return streak;
};

/**
 * POST /api/auth/register
 * -----------------------
 * Creates a new user account after validating required fields
 * and password rules, then stores a hashed password.
 *
 * Parameters:
 * - req.body.firstName?: string
 *   User's first name
 * - req.body.lastName?: string
 *   User's last name
 * - req.body.email?: string
 *   UNCW email address used for login
 * - req.body.password?: string
 *   Raw password to validate and hash
 * - req.body.confirmPassword?: string
 *   Password confirmation that must match password
 *
 * Returns:
 * - 201 with a sanitized user payload when registration succeeds
 * - 400/409 with an error message when validation fails
 *
 * Exceptions:
 * - May propagate database or hashing failures to Express if an unexpected error occurs
 */
app.post("/api/auth/register", async (req, res) => {
  const {
    firstName,
    lastName,
    email,
    password,
    confirmPassword,
  }: {
    firstName?: string;
    lastName?: string;
    email?: string;
    password?: string;
    confirmPassword?: string;
  } = req.body;

  if (!firstName?.trim()) {
    res.status(400).json({ error: "First name is required." });
    return;
  }
  if (!lastName?.trim()) {
    res.status(400).json({ error: "Last name is required." });
    return;
  }
  if (!email?.trim()) {
    res.status(400).json({ error: "UNCW email is required." });
    return;
  }

  const normalizedEmail = normalizeUncwEmail(email);
  if (!normalizedEmail) {
    res.status(400).json({ error: "Email must end in @uncw.edu." });
    return;
  }

  if (!password) {
    res.status(400).json({ error: "Password is required." });
    return;
  }

  const passwordError = validatePassword(password);
  if (passwordError) {
    res.status(400).json({ error: passwordError });
    return;
  }

  if (password !== confirmPassword) {
    res.status(400).json({ error: "Passwords do not match." });
    return;
  }

  const existingUser = await prisma.user.findUnique({
    where: { email: normalizedEmail },
  });
  if (existingUser) {
    res
      .status(409)
      .json({ error: "An account with this email already exists." });
    return;
  }

  const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);
  const user = await prisma.user.create({
    data: {
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      email: normalizedEmail,
      passwordHash,
    },
    select: {
      id: true,
      firstName: true,
      lastName: true,
      email: true,
      role: true,
    },
  });

  res.status(201).json({ user });
});

/**
 * POST /api/auth/login
 * --------------------
 * Authenticates an existing user with email and password.
 *
 * Parameters:
 * - req.body.email?: string
 *   UNCW email address for the account
 * - req.body.password?: string
 *   Raw password to compare against the stored hash
 *
 * Returns:
 * - 200 with a sanitized user payload when authentication succeeds
 * - 400/401 with an error message when credentials are missing or invalid
 *
 * Exceptions:
 * - May propagate database or hashing failures to Express if an unexpected error occurs
 */
app.post("/api/auth/login", async (req, res) => {
  const { email, password }: { email?: string; password?: string } = req.body;

  if (!email?.trim()) {
    res.status(400).json({ error: "UNCW email is required." });
    return;
  }
  if (!password) {
    res.status(400).json({ error: "Password is required." });
    return;
  }

  const normalizedEmail = normalizeUncwEmail(email);
  if (!normalizedEmail) {
    res.status(400).json({ error: "Email must end in @uncw.edu." });
    return;
  }
  const user = await prisma.user.findUnique({
    where: { email: normalizedEmail },
  });

  if (!user) {
    res.status(401).json({ error: "Invalid email or password." });
    return;
  }

  const isPasswordValid = await bcrypt.compare(password, user.passwordHash);
  if (!isPasswordValid) {
    res.status(401).json({ error: "Invalid email or password." });
    return;
  }

  res.json({
    user: {
      id: user.id,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      role: user.role,
    },
  });
});
/**
 * Serve uploaded images publicly
 */
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

/**
 * Ensure uploads folder exists
 */
const uploadDir = path.join(__dirname, "uploads");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

/**
 * Multer storage configuration
 * - Saves files in uploads folder
 * - Renames files to avoid conflicts
 */
const storage = multer.diskStorage({
  destination: (
    _req: Request,
    _file: Express.Multer.File,
    cb: DestinationCallback,
  ) => {
    cb(null, uploadDir);
  },
  filename: (
    _req: Request,
    file: Express.Multer.File,
    cb: FilenameCallback,
  ) => {
    const uniqueName = `${Date.now()}-${file.originalname.replace(/\s+/g, "-")}`;
    cb(null, uniqueName);
  },
});

const upload = multer({ storage });

/**
 * Request logger (for debugging)
 */
app.use((req: Request, _res: Response, next: NextFunction) => {
  console.log(`Request: ${req.method} ${req.url}`);
  next();
});

/**
 * Root route (health check)
 */
app.get("/", (_req, res) => {
  res.send("Server is running!");
});

/**
 * GET /api/pr
 * -----------
 * Fetch PRs for a user
 * - If userId is provided → filter by user
 * - Otherwise → return all PRs
 */
app.get("/api/pr", async (req, res) => {
  const userId = Number(req.query.userId);

  try {
    const prs = await prisma.pR.findMany({
      where: Number.isNaN(userId) ? {} : { userId },
      orderBy: { id: "desc" },
    });

    res.json(prs);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  }
});

/**
 * POST /api/pr
 * ------------
 * Save a new PR
 */
app.post("/api/pr", async (req, res) => {
  const { exercise, value, userId } = req.body;

  try {
    const pr = await prisma.pR.create({
      data: {
        exercise,
        value: Number(value),
        userId: Number(userId) || 1, // fallback if missing
      },
    });

    res.json(pr);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  }
});

/**
 * POST /api/users/:id/profile-image
 * ---------------------------------
 * Uploads a profile image for a user
 */
app.post(
  "/api/users/:id/profile-image",
  upload.single("profileImage"),
  async (req: Request, res: Response) => {
    const userId = Number(req.params.id);
    const requestWithFile = req as RequestWithFile;

    if (!requestWithFile.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }

    try {
      const imagePath = `/uploads/${requestWithFile.file.filename}`;

      const updatedUser = await prisma.user.update({
        where: { id: userId },
        data: { profileImage: imagePath },
      });

      res.json(updatedUser);
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: "Failed to upload profile image" });
    }
  },
);

/**
 * GET /api/users/:id/profile-image
 * --------------------------------
 * Retrieves the profile image path for a user
 */
app.get("/api/users/:id/profile-image", async (req, res) => {
  const userId = Number(req.params.id);

  try {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { profileImage: true },
    });

    res.json({ profileImage: user?.profileImage ?? null });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch profile image" });
  }
});

/**
 * POST /api/friends
 * -----------------
 * Adds a friendship link using a UNCW username prefix or email.
 */
app.post("/api/friends", async (req, res) => {
  const { userId, friendUsername, friendEmail } = req.body as {
    userId?: number;
    friendUsername?: string;
    friendEmail?: string;
  };

  const currentUserId = Number(userId);
  if (!Number.isFinite(currentUserId)) {
    res.status(400).json({ error: "Valid userId is required." });
    return;
  }

  const friendInput = friendUsername ?? friendEmail ?? "";
  const normalizedFriendEmail = normalizeUncwEmail(friendInput);
  if (!normalizedFriendEmail) {
    res
      .status(400)
      .json({ error: "Friend must be a valid UNCW username/email." });
    return;
  }

  try {
    const currentUser = await prisma.user.findUnique({
      where: { id: currentUserId },
      select: { id: true, email: true },
    });
    if (!currentUser) {
      res.status(404).json({ error: "Current user not found." });
      return;
    }

    const friend = await prisma.user.findUnique({
      where: { email: normalizedFriendEmail },
      select: {
        id: true,
        email: true,
        firstName: true,
        lastName: true,
        profileImage: true,
      },
    });
    if (!friend) {
      res.status(404).json({ error: "No user found for that UNCW username." });
      return;
    }

    if (friend.id === currentUser.id) {
      res.status(400).json({ error: "You cannot add yourself as a friend." });
      return;
    }

    const [leftId, rightId] =
      currentUser.id < friend.id
        ? [currentUser.id, friend.id]
        : [friend.id, currentUser.id];

    const friendship = await prisma.friendship.upsert({
      where: {
        userId_friendId: {
          userId: leftId,
          friendId: rightId,
        },
      },
      update: {},
      create: {
        userId: leftId,
        friendId: rightId,
      },
      include: {
        user: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
            profileImage: true,
          },
        },
        friend: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
            profileImage: true,
          },
        },
      },
    });

    res.status(201).json({
      friendship,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Unable to add friend." });
  }
});

/**
 * GET /api/friends
 * ----------------
 * Lists friend users for a given user.
 */
app.get("/api/friends", async (req, res) => {
  const userId = Number(req.query.userId);
  if (!Number.isFinite(userId)) {
    res
      .status(400)
      .json({ error: "Valid userId query parameter is required." });
    return;
  }

  try {
    const friendships = await prisma.friendship.findMany({
      where: {
        OR: [{ userId }, { friendId: userId }],
      },
      include: {
        user: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
            profileImage: true,
          },
        },
        friend: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
            profileImage: true,
          },
        },
      },
    });

    const friends = friendships.map((link) =>
      link.userId === userId ? link.friend : link.user,
    );

    res.json(friends);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Unable to load friends." });
  }
});

/**
 * GET /api/leaderboards
 * ---------------------
 * Generates a leaderboard by consecutive-day workout streaks
 * among the logged-in user and their friends.
 */
app.get("/api/leaderboards", async (req, res) => {
  const userId = Number(req.query.userId);
  if (!Number.isFinite(userId)) {
    res
      .status(400)
      .json({ error: "Valid userId query parameter is required." });
    return;
  }

  try {
    const friendships = await prisma.friendship.findMany({
      where: {
        OR: [{ userId }, { friendId: userId }],
      },
      select: { userId: true, friendId: true },
    });

    const participantIds = new Set<number>([userId]);
    friendships.forEach((link) => {
      participantIds.add(link.userId === userId ? link.friendId : link.userId);
    });

    const users = await prisma.user.findMany({
      where: { id: { in: Array.from(participantIds) } },
      select: { id: true, firstName: true, lastName: true, email: true },
    });

    const workouts = await prisma.workout.findMany({
      where: { userId: { in: Array.from(participantIds) } },
      select: { userId: true, performedAt: true },
      orderBy: { performedAt: "desc" },
    });

    const workoutsByUser = new Map<number, Date[]>();
    for (const workout of workouts) {
      const existing = workoutsByUser.get(workout.userId) ?? [];
      existing.push(workout.performedAt);
      workoutsByUser.set(workout.userId, existing);
    }

    const leaderboard = users
      .map((user) => {
        const dates = workoutsByUser.get(user.id) ?? [];
        return {
          userId: user.id,
          name: `${user.firstName} ${user.lastName}`.trim(),
          email: user.email,
          streak: computeCurrentStreak(dates),
          totalWorkouts: dates.length,
        };
      })
      .sort(
        (a, b) =>
          b.streak - a.streak ||
          b.totalWorkouts - a.totalWorkouts ||
          a.name.localeCompare(b.name),
      )
      .map((entry, index) => ({
        ...entry,
        position: index + 1,
      }));

    res.json(leaderboard);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  }
});

/**
 * Machine reports (temporary in-memory storage)
 */
const machineReports: {
  id: number;
  machineName: string;
  location: string;
  issue: string;
  createdAt: string;
}[] = [];

/**
 * GET /api/reports
 * ----------------
 * Returns all machine reports
 */
app.get("/api/reports", (_req, res) => {
  res.json(machineReports);
});

/**
 * POST /api/reports
 * -----------------
 * Submits a new machine report
 */
app.post("/api/reports", (req, res) => {
  const { machineName, location, issue } = req.body;

  if (!machineName || !location || !issue) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  const report = {
    id: machineReports.length + 1,
    machineName,
    location,
    issue,
    createdAt: new Date().toISOString(),
  };

  machineReports.push(report);
  res.status(201).json(report);
});

/**
 * GET /api/facility-counts
 * ------------------------
 * Fetches live facility data from external API
 */
app.get("/api/facility-counts", async (_req, res) => {
  const apiKey = process.env.FACILITY_API_KEY;

  if (!apiKey) {
    return res.status(500).json({ error: "FACILITY_API_KEY not configured" });
  }

  try {
    const response = await fetch(
      `https://goboardapi.azurewebsites.net/api/FacilityCount/GetCountsByAccount?AccountAPIKey=${encodeURIComponent(apiKey)}`,
    );

    if (!response.ok) {
      return res.status(response.status).json({
        error: "Facility API request failed",
      });
    }

    const data = await response.json();
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(502).json({ error: "Unable to fetch facility data" });
  }
});

/**
 * GET all users from database
 * (without passwordHash)
 */
app.get("/users", async (_req, res) => {
  const users = await prisma.user.findMany({
    select: {
      id: true,
      firstName: true,
      lastName: true,
      email: true,
      role: true,
    },
  });
  res.json(users);
});

/**
 * POST create a new user
 * (public helper route; prefer `/api/auth/register` for new accounts)
 */
/**
 * POST create a new user
 * (public helper route; prefer `/api/auth/register` for new accounts)
 */
app.post("/users", async (req, res) => {
  const {
    email,
    name,
    firstName,
    lastName,
    password,
  }: {
    email?: string;
    name?: string;
    firstName?: string;
    lastName?: string;
    password?: string;
  } = req.body;

  if (!email?.trim()) {
    res.status(400).json({ error: "Email is required." });
    return;
  }

  const fallbackName = name?.trim() || "User";
  const derivedFirstName = firstName?.trim() || fallbackName;
  const derivedLastName = lastName?.trim() || "User";
  const passwordHash = await bcrypt.hash(
    password ?? "temporary-password-placeholder",
    SALT_ROUNDS,
  );

  const user = await prisma.user.create({
    data: {
      email: email.trim().toLowerCase(),
      name: fallbackName,
      firstName: derivedFirstName,
      lastName: derivedLastName,
      passwordHash,
    }, // insert into database
  });

  res.json(user); // return created user
});

// POST create a new workout with exercises
// Temporary demo user creation so workouts can be saved
// before full authentication/user selection is implemented.
app.post("/api/workouts", async (req, res) => {
  try {
    const { name, exercises, userId, performedAt } = req.body;
    const normalizedUserId = Number(userId);

    if (!Number.isFinite(normalizedUserId)) {
      res.status(400).json({ error: "Valid userId is required." });
      return;
    }

    if (!name || !Array.isArray(exercises) || exercises.length === 0) {
      res.status(400).json({ error: "Missing required workout data." });
      return;
    }

    const user = await prisma.user.findUnique({
      where: { id: normalizedUserId },
      select: { id: true },
    });

    if (!user) {
      res.status(404).json({ error: "User not found." });
      return;
    }

    const parsedPerformedAt = performedAt ? new Date(performedAt) : new Date();
    if (Number.isNaN(parsedPerformedAt.getTime())) {
      res.status(400).json({ error: "Invalid performedAt date." });
      return;
    }

    const workout = await prisma.workout.create({
      data: {
        name,
        muscleGroup: "Mixed",
        userId: normalizedUserId,
        performedAt: parsedPerformedAt,
        exercises: {
          create: exercises.map(
            (exercise: {
              exerciseName: string;
              equipment: string;
              sets: string;
              reps: string;
            }) => ({
              exerciseName: exercise.exerciseName,
              equipment: exercise.equipment,
              sets: exercise.sets,
              reps: exercise.reps,
            }),
          ),
        },
      },
      include: {
        exercises: true,
      },
    });

    res.status(201).json(workout);
  } catch (error) {
    console.error("Error saving workout:", error);
    res.status(500).json({ error: "Failed to save workout." });
  }
});

// GET all workouts with exercises
app.get("/api/workouts", async (req, res) => {
  try {
    const userId = Number(req.query.userId);
    const workouts = await prisma.workout.findMany({
      where: Number.isFinite(userId) ? { userId } : {},
      include: {
        exercises: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    res.json(workouts);
  } catch (error) {
    console.error("Error fetching workouts:", error);
    res.status(500).json({ error: "Failed to fetch workouts" });
  }
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`); // server start message
});
