import type { Server } from "node:http";

import app from "./app";
import { env } from "./config/env";
import { connectDatabase, disconnectDatabase } from "./database";
import { errorLogger } from "./logger/error.logger";

let server: Server;

async function bootstrap(): Promise<void> {
  try {
    await connectDatabase();

    server = app.listen(env.PORT, () => {
      errorLogger.info(
        {
          port: env.PORT,
          environment: env.NODE_ENV,
        },
        "Server started successfully",
      );
    });
  } catch (error) { 
    errorLogger.error(
      {
        error,
      },
      "Failed to start server",
    );

    process.exit(1);
  }
}

async function shutdown(signal: string): Promise<void> {
  errorLogger.warn({ signal }, "Shutdown signal received");

  server.close(() => {
    void disconnectDatabase()
      .then(() => {
        errorLogger.info("Server stopped successfully");
        process.exit(0);
      })
      .catch((error) => {
        errorLogger.error({ error }, "Failed during shutdown");
        process.exit(1);
      });
  });
}

process.on("SIGINT", () => {
  void shutdown("SIGINT");
});

process.on("SIGTERM", () => {
  void shutdown("SIGTERM");
});

void bootstrap();
