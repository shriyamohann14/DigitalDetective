import { Router } from 'express';
import { UserController } from './user.controller';
import { updateProfileSchema } from './user.validator';
import { authenticateJWT } from '../../middlewares/auth.middleware';
// Updated import to match your filename and function name
import { validation } from '../../middlewares/validation.middleware';

const router = Router();
const controller = new UserController();

router.use(authenticateJWT);

router.get('/me', controller.getMe);
// Updated from validate(...) to validation(...)
router.patch('/me', validation(updateProfileSchema), controller.updateMe);
router.get('/me/stats', controller.getMyStats);

export default router;