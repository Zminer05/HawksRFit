import type { UserEntry } from "../models/user.model.ts";

export const sampleUsers: UserEntry[] = [
  {
    name: "Alex Johnson",
    userID: "friend-001",
    isStudent: true,
    UNCWEmail: "alex.johnson@uncw.edu",
    passwordHash: "hashedPassword1",
    fitnessGoals: "Lose weight",
    joinDate: new Date("2025-01-15"),
    height: 180,
    userWeight: 75,
  },
  {
    name: "Sam Williams",
    userID: "friend-002",
    isStudent: false,
    UNCWEmail: "sam.williams@uncw.edu",
    passwordHash: "hashedPassword2",
    fitnessGoals: "Build muscle",
    joinDate: new Date("2025-02-01"),
    height: 175,
    userWeight: 70,
  },
  {
    name: "Jordan Lee",
    userID: "friend-003",
    isStudent: true,
    UNCWEmail: "jordan.lee@uncw.edu",
    passwordHash: "hashedPassword3",
    fitnessGoals: "Maintain fitness",
    joinDate: new Date("2024-11-20"),
    height: 165,
    userWeight: 65,
  },
];
