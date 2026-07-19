import { Request, Response, NextFunction } from 'express';
import { UserService } from './user.service';

export class UserController {
  private userService: UserService;

  constructor() {
    this.userService = new UserService();
  }

  getMe = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      // req.user.id is injected from your JWT authentication middleware
      const userId = req.user?.id; 
      if (!userId) {
        res.status(401).json({ success: false, error: 'Unauthorized' });
        return;
      }

      const profile = await this.userService.getProfile(userId);
      res.status(200).json({ success: true, data: profile });
    } catch (error: any) {
      res.status(404).json({ success: false, error: error.message });
    }
  };

  updateMe = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const userId = req.user?.id;
      if (!userId) {
        res.status(401).json({ success: false, error: 'Unauthorized' });
        return;
      }

      const updatedProfile = await this.userService.updateProfile(userId, req.body);
      res.status(200).json({ success: true, data: updatedProfile });
    } catch (error: any) {
      res.status(400).json({ success: false, error: error.message });
    }
  };

  getMyStats = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const userId = req.user?.id;
      if (!userId) {
        res.status(401).json({ success: false, error: 'Unauthorized' });
        return;
      }

      const stats = await this.userService.getPlayerStats(userId);
      res.status(200).json({ success: true, data: stats });
    } catch (error: any) {
      res.status(404).json({ success: false, error: error.message });
    }
  };
}