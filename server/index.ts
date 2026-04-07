// Import necessary modules
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(bodyParser.json());

// Authentication Routes
app.post('/api/auth/login', (req, res) => { /* login logic */ });
app.post('/api/auth/register', (req, res) => { /* registration logic */ });

// PR Routes
app.post('/api/pr', (req, res) => { /* PR submission logic */ });
app.get('/api/pr', (req, res) => { /* get PRs logic */ });

// Profile Image Routes
app.post('/api/profile', (req, res) => { /* profile image upload logic */ });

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
// Leaderboards Routes
app.get('/api/leaderboards', (req, res) => { /* get leaderboards logic */ });

// Reports Routes
app.get('/api/reports', (req, res) => { /* get reports logic */ });

// Facility Counts Routes
app.get('/api/facility-counts', (req, res) => { /* get facility counts logic */ });

// Users Routes
app.get('/api/users', (req, res) => { /* get users logic */ });

// Workouts Routes
app.get('/api/workouts', (req, res) => { /* get workouts logic */ });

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
// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
