import { LeaderboardRepository } from './leaderboard.repository';
import { LeaderboardFilter, LeaderboardEntry } from './leaderboard.types';

export class LeaderboardService {
  private leaderboardRepository: LeaderboardRepository;

  constructor() {
    this.leaderboardRepository = new LeaderboardRepository();
  }

  async getGlobalLeaderboard(filters: LeaderboardFilter) {
    const { users, totalUsers, page, limit } = await this.leaderboardRepository.getTopPlayers(filters);
    const startIndex = (page - 1) * limit;

    // Mapping rows into structural format with correct relative ranks
    const entries: LeaderboardEntry[] = users.map((user, index) => ({
      rank: startIndex + index + 1,
      userId: user.id,
      username: user.username,
      score: user.score,
      level: user.level,
      casesCompleted: user._count.userCases,
    }));

    return {
      entries,
      pagination: {
        total: totalUsers,
        page,
        limit,
        totalPages: Math.ceil(totalUsers / limit),
      },
    };
  }
}