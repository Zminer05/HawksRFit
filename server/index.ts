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

  const normalizedEmail = email.toLowerCase().trim();
  if (!normalizedEmail.endsWith("@uncw.edu")) {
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

  const normalizedEmail = email.toLowerCase().trim();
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
 * GET /api/leaderboards
 * ---------------------
 * Generates a leaderboard from PR values
 */
app.get("/api/leaderboards", async (_req, res) => {
  try {
    const prs = await prisma.pR.findMany({
      orderBy: { value: "desc" },
    });

    const leaderboard = prs.map((entry, index) => ({
      userID: entry.id,
      streak: Math.round(entry.value),
      totalWorkouts: Math.round(entry.value),
      position: index + 1,
      exercise: entry.exercise,
      value: entry.value,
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
  const { email, name } = req.body; // get data from request body

  const user = await prisma.user.create({
    data: { email, name }, // insert into database
  });

  res.json(user); // return created user
});

// POST PR
app.post("/api/pr", async (req, res) => {
  const { exercise, value } = req.body;
  if (!email || !firstName || !lastName || !password) {
    res.status(400).json({
      error: "email, firstName, lastName, and password are required.",
    });
    return;
  }

  const normalizedEmail = String(email).toLowerCase().trim();
  const passwordHash = await bcrypt.hash(String(password), SALT_ROUNDS);

  const user = await prisma.user.create({
    data: {
      email: normalizedEmail,
      firstName: String(firstName).trim(),
      lastName: String(lastName).trim(),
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

  res.json(user);
});

/**
 * Start server
 */
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});

// POST create a new workout with exercises
// Temporary demo user creation so workouts can be saved
// before full authentication/user selection is implemented.
app.post("/api/workouts", async (req, res) => {
  try {
    const { name, exercises } = req.body;

    if (!name || !Array.isArray(exercises) || exercises.length === 0) {
      res.status(400).json({ error: "Missing required workout data." });
      return;
    }

    // Find or create a default test user for development/demo purposes
    let testUser = await prisma.user.findUnique({
      where: { email: "demo.user@hawksrfit.com" },
    });

    if (!testUser) {
      testUser = await prisma.user.create({
        data: {
          email: "demo.user@hawksrfit.com",
          name: "Demo User",
        },
      });
    }

    const workout = await prisma.workout.create({
      data: {
        name,
        userId: testUser.id,
        exercises: {
          create: exercises.map(
            (exercise: {
              muscleGroup: string;
              exerciseName: string;
              equipment: string;
              sets: string;
              reps: string;
            }) => ({
              muscleGroup: exercise.muscleGroup,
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
    const workouts = await prisma.workout.findMany({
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
