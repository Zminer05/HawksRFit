import express from "express";
import cors from "cors";
import "dotenv/config";
import { prisma } from "./lib/prisma";

const app = express();
const port = Number(process.env.PORT ?? 3000);

app.use(cors()); // allows requests from frontend
app.use(express.json()); // parses incoming JSON requests

// Proxy the live facility-count request through the backend so the
// API key can stay in server/.env and never ship out.
app.get("/api/facility-counts", async (_req, res) => {
  const apiKey = process.env.FACILITY_API_KEY;

  if (!apiKey) {
    res.status(500).json({ error: "FACILITY_API_KEY is not configured." });
    return;
  }

  try {
    // This is the only place the API key should be used.
    const response = await fetch(
      `https://goboardapi.azurewebsites.net/api/FacilityCount/GetCountsByAccount?AccountAPIKey=${encodeURIComponent(apiKey)}`,
    );

    if (!response.ok) {
      res.status(response.status).json({
        error: `Facility API request failed with status ${response.status}.`,
      });
      return;
    }

    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error("Error fetching facility data:", error);
    res.status(502).json({ error: "Unable to fetch facility data." });
  }
});

// GET all users from database
app.get("/users", async (req, res) => {
  const users = await prisma.user.findMany(); // fetch all users
  res.json(users); // return users as JSON
});

/**
 * POST create a new user
 * (public helper route; prefer `/api/auth/register` for new accounts)
 */
app.post("/users", async (req, res) => {
   const { email, firstName, lastName, password } = req.body;

   if (!email || !firstName || !lastName || !password) {
     return res.status(400).json({
       error: "email, firstName, lastName, and password are required.",
     });
   }

   try {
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

     res.status(201).json({ user });
   } catch (err) {
     console.error(err);
     res.status(500).json({ error: "Failed to create user" });
   }
});

// POST PR
app.post("/api/pr", async (req, res) => {
  const { exercise, value } = req.body;

  const pr = await prisma.pR.create({
    data: {
      exercise,
      value,
    },
  });

  res.json(pr);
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
