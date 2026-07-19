export interface UserProfile {
  id: string;
  email: string;
  username: string;
  score: number;
  level: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface UserStats {
  rank?: number;
  casesCompleted: number;
  totalScore: number;
  currentLevel: number;
}