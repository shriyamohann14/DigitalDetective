import { Router } from 'express';
import { CaseController } from './case.controller';
import { submitAnswerSchema, caseIdParamSchema } from './case.validator';
import { authenticateJWT } from '../../middlewares/auth.middleware';
import { validation } from '../../middlewares/validation.middleware';

const router = Router();
const controller = new CaseController();

// Safe Route Guards for Active Players
router.use(authenticateJWT);

router.get('/', controller.getAllCases);
router.get('/:id', validation(caseIdParamSchema), controller.getCaseById);
router.post('/:id/submit', validation(submitAnswerSchema), controller.submitAnswers);

export default router;