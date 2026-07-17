import { Router } from "express";
import apiRouter from "./api";
import healthRouter from "../features/health/health.routes";

const router = Router();

router.use("/api", apiRouter);
router.use("/health", healthRouter);

export default router;
