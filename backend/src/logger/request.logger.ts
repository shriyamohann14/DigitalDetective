import pino from "pino";

import { loggerConfig } from "../config/logger";

export const requestLogger = pino(loggerConfig).child({
  module: "request",
});
