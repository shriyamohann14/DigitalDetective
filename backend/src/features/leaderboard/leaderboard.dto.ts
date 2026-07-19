import { LeaderboardEntry } from './leaderboard.types';

export interface LeaderboardResponseDTO {
  success: boolean;
  data: {
    entries: LeaderboardEntry[];
    pagination: {
      total: number;
      page: number;
      limit: number;
      totalPages: number;
    };
  };
}