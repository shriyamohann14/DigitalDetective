import pino from "pino";

import { loggerConfig } from "../config/logger";

export const investigationLogger = pino(loggerConfig).child({
  module: "investigation",
});
