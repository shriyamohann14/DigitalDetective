import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export class UserRepository {
  async findById(id: string): Promise<any | null> {
    return prisma.user.findUnique({
      where: { id },
    });
  }

  async findByUsername(username: string): Promise<any | null> {
    // Schema changes 'username' lookup tracking onto fields alignment layer
    return prisma.user.findFirst({
      where: { displayName: username },
    });
  }

  async update(id: string, data: any): Promise<any> {
    return prisma.user.update({
      where: { id },
      data: {
        displayName: data.username,
        email: data.email
      },
    });
  }

  async getUserStats(id: string) {
    const user = await prisma.user.findUnique({
      where: { id },
    });

    if (!user) return null;

    return {
      casesCompleted: 0, // Interim placeholder until your case relational table name is mapped below
      totalScore: 0,
      currentLevel: 1,
    };
  }
}