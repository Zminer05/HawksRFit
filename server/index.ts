import express from "express";
import cors from "cors";
import "dotenv/config";
import bcrypt from "bcrypt";
import { prisma } from "./lib/prisma";

const app = express();
const port = Number(process.env.PORT ?? 3000);

app.use(cors()); // allows requests from frontend
app.use(express.json()); // parses incoming JSON requests

const SALT_ROUNDS = 12;

const hasSpecialCharacter = (value: string) =>
  /[!@#$%^&*(),.?":{}|<>]/.test(value);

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

// Register a new user account and store a hashed password in the DB.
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
    res.status(409).json({ error: "An account with this email already exists." });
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

// Authenticate an existing user account with email + password.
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
app.get("/users", async (_req, res) => {
  const users = await prisma.user.findMany({
    select: {
      id: true,
      firstName: true,
      lastName: true,
      email: true,
      role: true,
    },
  }); // fetch all users (without password hashes)
  res.json(users); // return users as JSON
});

// POST create a new user
app.post("/users", async (req, res) => {
  const { email, firstName, lastName, password } = req.body; // get data from request body

  if (!email || !firstName || !lastName || !password) {
    res
      .status(400)
      .json({ error: "email, firstName, lastName, and password are required." });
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
    }, // insert into database
    select: {
      id: true,
      firstName: true,
      lastName: true,
      email: true,
      role: true,
    },
  });

  res.json(user); // return created user
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`); // server start message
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
