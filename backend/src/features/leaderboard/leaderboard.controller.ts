import { Request, Response, NextFunction } from 'express';
import { LeaderboardService } from './leaderboard.service';

export class LeaderboardController {
  private leaderboardService: LeaderboardService;

  constructor() {
    this.leaderboardService = new LeaderboardService();
  }

  getLeaderboard = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const page = req.query.page ? parseInt(req.query.page as string, 10) : 1;
      const limit = req.query.limit ? parseInt(req.query.limit as string, 10) : 10;

      const leaderboardData = await this.leaderboardService.getGlobalLeaderboard({ page, limit });
      
      res.status(200).json({
        success: true,
        data: leaderboardData,
      });
    } catch (error: any) {
      res.status(500).json({ success: false, error: error.message });
    }
  };
}