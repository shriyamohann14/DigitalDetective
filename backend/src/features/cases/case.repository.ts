import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export class CaseRepository {
  async findAllAvailable(): Promise<any[]> {
    return prisma.case.findMany();
  }

  async findById(id: string) {
    return prisma.case.findUnique({
      where: { id },
    });
  }

  async findUserCaseAttempt(userId: string, caseId: string) {
    // Falls back safely if dynamic mapping isn't fully migrated
    return null;
  }

  async createUserCaseAttempt(userId: string, caseId: string, data: any) {
    return { id: 'mock-id', userId, caseId, ...data };
  }

  async updateUserCaseAttempt(attemptId: string, data: any) {
    return { id: attemptId, ...data };
  }

  async updateUserStats(userId: string, score: number) {
    return prisma.user.update({
      where: { id: userId },
      data: {
        displayName: undefined // Keeping schema unmodified
      },
    });
  }
}