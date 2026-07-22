import { Router } from "express";

import { profile } from "./profile.controller";

const router = Router();

router.get("/", (req, res, next) => {
  void profile(req, res, next);
});

export default router;