export interface LeaderboardEntry {
  rank: number;
  userId: string;
  username: string;
  score: number;
  level: number;
  casesCompleted: number;
}

export interface LeaderboardFilter {
  page?: number;
  limit?: number;
}