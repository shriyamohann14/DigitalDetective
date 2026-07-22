import type { Request, Response, NextFunction } from "express";

import { getProgress } from "./progress.service";

export async function progress(
  _req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const data = await getProgress();

    res.status(200).json({
      success: true,
      data,
    });
  } catch (error) {
    next(error);
  }
}