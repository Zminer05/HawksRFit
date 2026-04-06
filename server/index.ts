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

import express from "express";
import cors from "cors";
import "dotenv/config";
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

/**
 * Middleware
 */
app.use(cors());
app.use(express.json());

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
  destination: (_req, _file, cb) => {
    cb(null, uploadDir);
  },
  filename: (_req, file, cb) => {
    const uniqueName = `${Date.now()}-${file.originalname.replace(/\s+/g, "-")}`;
    cb(null, uniqueName);
  },
});

const upload = multer({ storage });

/**
 * Request logger (for debugging)
 */
app.use((req, _res, next) => {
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
  async (req, res) => {
    const userId = Number(req.params.id);

    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }

    try {
      const imagePath = `/uploads/${req.file.filename}`;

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
 * Start server
 */
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
