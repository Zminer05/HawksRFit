// server/index.ts
import express from "express";
import cors from "cors";
import "dotenv/config";
import { PrismaClient } from "@prisma/client";

// Initialize Prisma client
export const prisma = new PrismaClient();

const app = express();
const port = Number(process.env.PORT ?? 3000);

// Middlewares
app.use(cors());
app.use(express.json());

// Log all requests for debugging
app.use((req, _res, next) => {
  console.log(`Request: ${req.method} ${req.url}`);
  next();
});

// Root route
app.get("/", (_req, res) => {
  res.send("Server is running!");
});

// GET all users
app.get("/users", async (_req, res) => {
  try {
    const users = await prisma.user.findMany();
    res.json(users);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  }
});

// POST create a new user
app.post("/users", async (req, res) => {
  const { email, name } = req.body;
  try {
    const user = await prisma.user.create({
      data: { email, name },
    });
    res.json(user);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  }
});

// POST a PR
app.post("/api/pr", async (req, res) => {
  const { exercise, value } = req.body;
  try {
    const pr = await prisma.pR.create({ data: { exercise, value } });
    res.json(pr);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  }
});

// Example external API proxy (optional)
app.get("/api/facility-counts", async (_req, res) => {
  const apiKey = process.env.FACILITY_API_KEY;
  if (!apiKey)
    return res.status(500).json({ error: "FACILITY_API_KEY not configured" });

  try {
    const response = await fetch(
      `https://goboardapi.azurewebsites.net/api/FacilityCount/GetCountsByAccount?AccountAPIKey=${encodeURIComponent(apiKey)}`,
    );
    if (!response.ok)
      return res
        .status(response.status)
        .json({ error: "Facility API request failed" });

    const data = await response.json();
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(502).json({ error: "Unable to fetch facility data" });
  }
});

// Start server
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
