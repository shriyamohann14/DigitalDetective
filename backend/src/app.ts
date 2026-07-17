import express from "express";

import routes from "./routes";
import { applySecurityMiddleware } from "./middleware/security.middleware";
import { requestLoggerMiddleware } from "./middleware/requestLogger.middleware";
import { errorMiddleware } from "./middleware/error.middleware";
import { notFoundMiddleware } from "./middleware/notFound.middleware";

const app = express();

applySecurityMiddleware(app);

app.use(requestLoggerMiddleware);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(routes);

app.use(notFoundMiddleware);
app.use(errorMiddleware);

export default app;
