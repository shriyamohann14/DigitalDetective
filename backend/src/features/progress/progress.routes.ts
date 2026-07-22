import { Router } from "express";

import { progress } from "./progress.controller";

const router = Router();

router.get("/", (req, res, next) => {
  void progress(req, res, next);
});

export default router;