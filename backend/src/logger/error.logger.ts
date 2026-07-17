import pino from "pino";

import { loggerConfig } from "../config/logger";

export const errorLogger = pino(loggerConfig).child({
  module: "error",
});
