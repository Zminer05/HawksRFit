/**
 * User data class - represents a user in the system with their profile information
 */
export class User {
  name: string;
  userID: string;
  isStudent: boolean;
  UNCWEmail: string;
  passwordHash: string;
  fitnessGoals: string;
  joinDate: Date;
  height: number;
  userWeight: number;

  constructor(
    name: string,
    userID: string,
    isStudent: boolean,
    UNCWEmail: string,
    passwordHash: string,
    fitnessGoals: string,
    joinDate: Date,
    height: number,
    userWeight: number,
  ) {
    this.name = name;
    this.userID = userID;
    this.isStudent = isStudent;
    this.UNCWEmail = UNCWEmail;
    this.passwordHash = passwordHash;
    this.fitnessGoals = fitnessGoals;
    this.joinDate = joinDate;
    this.height = height;
    this.userWeight = userWeight;
  }
}

/** Sample list of Users*/
export const sampleUsers: User[] = [
  new User("Alex Johnson", "friend-001", true, "alex.johnson@uncw.edu", "hashedPassword1", "Lose weight", new Date("2025-01-15"), 180, 75),
  new User("Sam Williams", "friend-002", false, "sam.williams@uncw.edu", "hashedPassword2", "Build muscle", new Date("2025-02-01"), 175, 70),
  new User("Jordan Lee", "friend-003", true, "jordan.lee@uncw.edu", "hashedPassword3", "Maintain fitness", new Date("2024-11-20"), 165, 65),
];