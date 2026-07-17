import pino from "pino";

import { loggerConfig } from "../config/logger";

export const auditLogger = pino(loggerConfig).child({
  module: "audit",
});
