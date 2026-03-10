export interface LeaderboardEntry {
  userID: number;
  streak: number;
  // Not sure if we are going to calculate position on the backend or frontend
  //   position: number;
  totalWorkouts: number;
}
