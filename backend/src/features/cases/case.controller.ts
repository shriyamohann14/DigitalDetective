import { Request, Response, NextFunction } from 'express';
import { CaseService } from './case.service';

export class CaseController {
  private caseService: CaseService;

  constructor() {
    this.caseService = new CaseService();
  }

  getAllCases = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const cases = await this.caseService.getCases();
      res.status(200).json({ success: true, data: cases });
    } catch (error: any) {
      res.status(500).json({ success: false, error: error.message });
    }
  };

  getCaseById = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const caseId = req.params.id as string;
      const individualCase = await this.caseService.getCaseDetails(caseId);
      res.status(200).json({ success: true, data: individualCase });
    } catch (error: any) {
      res.status(404).json({ success: false, error: error.message });
    }
  };

  submitAnswers = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const userId = (req.user as any)?.id as string;
      const caseId = req.params.id as string;

      if (!userId) {
        res.status(401).json({ success: false, error: 'Unauthorized payload session' });
        return;
      }

      const evaluation = await this.caseService.evaluateInvestigation(userId, caseId, req.body);
      res.status(200).json(evaluation);
    } catch (error: any) {
      res.status(400).json({ success: false, error: error.message });
    }
  };
}