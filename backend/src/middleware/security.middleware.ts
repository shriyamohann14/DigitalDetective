import type { Express } from "express";
import cors from "cors";
import helmet from "helmet";

import { corsOptions } from "../config/cors";
import { helmetOptions } from "../config/helmet";

export function applySecurityMiddleware(app: Express): void {
  app.use(helmet(helmetOptions));
  app.use(cors(corsOptions));
}
