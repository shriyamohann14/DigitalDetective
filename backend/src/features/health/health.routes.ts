import { Router } from "express";

import { getHealth } from "./health.controller";

const router = Router();

router.get("/", (req, res, next) => {
  void getHealth(req, res, next);
});

export default router;
