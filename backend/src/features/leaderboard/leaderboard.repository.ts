// Replace leaderboard.repository.ts
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export class LeaderboardRepository {
  async getTopPlayers(filters: any) {
    const page = filters.page || 1;
    const limit = filters.limit || 10;
    const skip = (page - 1) * limit;

    const users = await prisma.user.findMany({
      skip,
      take: limit,
      select: {
        id: true,
        displayName: true,
      },
    });

    const totalUsers = await prisma.user.count();

    return { users, totalUsers, page, limit };
  }
}