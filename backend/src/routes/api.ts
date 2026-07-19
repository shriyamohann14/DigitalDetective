import { Router } from "express";

import healthRouter from "../features/health/health.routes";
import userRouter from "../features/users/user.routes";
import caseRouter from "../features/cases/case.routes";
import leaderboardRouter from "../features/leaderboard/leaderboard.routes";

const router = Router();

router.use("/health", healthRouter);
router.use("/users", userRouter);
router.use("/cases", caseRouter);
router.use("/leaderboard", leaderboardRouter);

export default router;
