import type { Request, Response, NextFunction } from "express";

import { getScores } from "./scores.service";

export async function scores(
  _req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const data = await getScores();

    res.status(200).json({
      success: true,
      data,
    });
  } catch (error) {
    next(error);
  }
}