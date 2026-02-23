/**
 * Friends - domain model for a user's friend connection.
 */
export interface Friends {
  name: string;
  id: string;
  numFriends: number;
  dateAdded: Date;
  status: string;
}

/** Sample list of Friends for testing during implementation. */
export const sampleFriends: Friends[] = [
  {
    name: "Alex Johnson",
    id: "friend-001",
    numFriends: 12,
    dateAdded: new Date("2025-01-15"),
    status: "active",
  },
  {
    name: "Sam Williams",
    id: "friend-002",
    numFriends: 8,
    dateAdded: new Date("2025-02-01"),
    status: "active",
  },
  {
    name: "Jordan Lee",
    id: "friend-003",
    numFriends: 24,
    dateAdded: new Date("2024-11-20"),
    status: "inactive",
  },
];
