import { Router } from 'express';
import { LeaderboardController } from './leaderboard.controller';
import { authenticateJWT } from '../../middleware/auth.middleware';

const router = Router();
const controller = new LeaderboardController();

// Leaderboards are gamified stats accessible to authenticated investigators
router.use(authenticateJWT);

router.get('/', controller.getLeaderboard);

export default router;