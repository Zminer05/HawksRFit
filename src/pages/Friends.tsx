/**
 * Friends data class - domain model for a user's friend connection.
 */
export class Friends {
  name: string;
  id: string;
  numFriends: number;
  dateAdded: Date;
  status: string;

  constructor(
    name: string,
    id: string,
    numFriends: number,
    dateAdded: Date,
    status: string
  ) {
    this.name = name;
    this.id = id;
    this.numFriends = numFriends;
    this.dateAdded = dateAdded;
    this.status = status;
  }
}

/** Sample list of Friends for testing during implementation. */
export const sampleFriends: Friends[] = [
  new Friends("Alex Johnson", "friend-001", 12, new Date("2025-01-15"), "active"),
  new Friends("Sam Williams", "friend-002", 8, new Date("2025-02-01"), "active"),
  new Friends("Jordan Lee", "friend-003", 24, new Date("2024-11-20"), "inactive"),
];
