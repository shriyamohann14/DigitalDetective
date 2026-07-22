import { Router } from "express";

import healthRouter from "../features/health/health.routes";
import userRouter from "../features/users/user.routes";
import caseRouter from "../features/cases/case.routes";
import leaderboardRouter from "../features/leaderboard/leaderboard.routes";
import progressRouter from "../features/progress/progress.routes";
import scoresRouter from "../features/scores/scores.routes";
import profileRouter from "../features/profile/profile.routes";

const router = Router();

router.use("/health", healthRouter);
router.use("/users", userRouter);
router.use("/cases", caseRouter);
router.use("/leaderboard", leaderboardRouter);
router.use("/progress", progressRouter);
router.use("/scores", scoresRouter);
router.use("/profile", profileRouter);
export default router;
