import type { Request, Response, NextFunction } from "express";

import { getProfile } from "./profile.service";

export async function profile(
  _req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const data = await getProfile();

    res.status(200).json({
      success: true,
      data,
    });
  } catch (error) {
    next(error);
  }
}