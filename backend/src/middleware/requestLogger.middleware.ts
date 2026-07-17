import pinoHttp from "pino-http";

import { requestLogger } from "../logger/request.logger";

export const requestLoggerMiddleware = pinoHttp({
  logger: requestLogger,
});
