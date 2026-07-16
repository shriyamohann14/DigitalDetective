import { PrismaClient } from "@prisma/client";
import { env } from "./env";

/**
 * Singleton Prisma Client. Never instantiate PrismaClient anywhere else —
 * repositories import this instance (04-Backend-Architecture.md §2.2).
 */
export const prisma = new PrismaClient({
  log: env.NODE_ENV === "development" ? ["warn", "error"] : ["error"],
});

export async function connectDatabase(): Promise<void> {
  await prisma.$connect();
}

export async function disconnectDatabase(): Promise<void> {
  await prisma.$disconnect();
}
