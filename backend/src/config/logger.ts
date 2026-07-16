import { env } from "./env";

/**
 * Base Pino configuration shared by the four logger instances in src/logger/
 * (04-Backend-Architecture.md §2.5). Redaction paths ensure secrets/PII
 * never reach a log line (06-Authentication.md §7).
 */
export const loggerConfig = {
  level: env.NODE_ENV === "production" ? "info" : "debug",
  redact: {
    paths: [
      "req.headers.authorization",
      "req.body.password",
      "req.body.confirmPassword",
      "req.body.justificationText",
      "*.passwordHash",
      "*.tokenHash",
    ],
    censor: "[redacted]",
  },
  transport:
    env.NODE_ENV === "development"
      ? { target: "pino-pretty", options: { colorize: true } }
      : undefined,
};
