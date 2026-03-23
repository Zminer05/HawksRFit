import express from "express";
import cors from "cors";
import "dotenv/config";
import { prisma } from "./lib/prisma";

const app = express();

app.use(cors()); // allows requests from frontend
app.use(express.json()); // parses incoming JSON requests

// GET all users from database
app.get("/users", async (req, res) => {
  const users = await prisma.user.findMany(); // fetch all users
  res.json(users); // return users as JSON
});

// POST create a new user
app.post("/users", async (req, res) => {
  const { email, name } = req.body; // get data from request body

  const user = await prisma.user.create({
    data: { email, name }, // insert into database
  });

  res.json(user); // return created user
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000"); // server start message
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
