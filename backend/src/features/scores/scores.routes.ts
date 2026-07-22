import { Router } from "express";

import { scores } from "./scores.controller";

const router = Router();

router.get("/", (req, res, next) => {
  void scores(req, res, next);
});

export default router;