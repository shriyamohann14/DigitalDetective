import type { CorsOptions } from "cors";
import { env } from "./env";

const allowedOrigins = env.CORS_ALLOWED_ORIGINS.split(",").map((origin) => origin.trim());

/**
 * Explicit allow-list, never a wildcard. `credentials: true` is required
 * so the refresh-token cookie is sent cross-origin between the Vercel
 * frontend and Render backend (10-Security-Architecture.md §7.3).
 */
export const corsOptions: CorsOptions = {
  origin(origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error(`Origin ${origin} not allowed by CORS`));
    }
  },
  credentials: true,
  methods: ["GET", "POST", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
};
