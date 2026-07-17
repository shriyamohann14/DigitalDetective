import { isDatabaseHealthy } from "../../database";

export async function getHealthStatus() {
  const database = await isDatabaseHealthy();

  return {
    status: database ? "healthy" : "unhealthy",
    database,
    timestamp: new Date().toISOString(),
  };
}
