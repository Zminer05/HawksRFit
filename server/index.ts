import express from "express";
import cors from "cors";
import "dotenv/config";
import { prisma } from "./lib/prisma";

const app = express();

app.use(cors());
app.use(express.json());

// GET
app.get("/users", async (req, res) => {
  const users = await prisma.user.findMany();
  res.json(users);
});

// POST
app.post("/users", async (req, res) => {
  const { email, name } = req.body;

  const user = await prisma.user.create({
    data: { email, name },
  });

  res.json(user);
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
