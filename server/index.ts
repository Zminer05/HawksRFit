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
  try {
    const users = await prisma.user.findMany(); // fetch all users
    res.json(users); // return users as JSON
  } catch (error) {
    console.error("Error fetching users:", error);
    res.status(500).json({ error: "Failed to fetch users." });
  }
});

// POST create a new user
app.post("/users", async (req, res) => {
  const { email, name } = req.body; // get data from request body

  try {
    const user = await prisma.user.create({
      data: { email, name }, // insert into database
    });

    res.json(user); // return created user
  } catch (error) {
    console.error("Error creating user:", error);
    res.status(500).json({ error: "Failed to create user." });
  }
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`); // server start message
});

// POST PR
app.post("/api/pr", async (req, res) => {
  const { exercise, value } = req.body;

  try {
    const pr = await prisma.pR.create({
      data: {
        exercise,
        value,
      },
    });

    res.json(pr);
  } catch (error) {
    console.error("Error saving PR:", error);
    res.status(500).json({ error: "Failed to save PR." });
  }
});
