import pino from "pino";

import { loggerConfig } from "../config/logger";

export const securityLogger = pino(loggerConfig).child({
  module: "security",
});
