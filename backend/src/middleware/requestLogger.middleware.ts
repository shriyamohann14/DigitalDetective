import pinoHttp from "pino-http";
import pino from "pino";

import { loggerConfig } from "../config/logger";

export const requestLoggerMiddleware = pinoHttp({
  logger: pino(loggerConfig),
});
