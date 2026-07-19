import { CaseRepository } from './case.repository';

export class CaseService {
  private caseRepository: CaseRepository;

  constructor() {
    this.caseRepository = new CaseRepository();
  }

  async getCases() {
    return this.caseRepository.findAllAvailable();
  }

  async getCaseDetails(caseId: string) {
    const activeCase = await this.caseRepository.findById(caseId);
    if (!activeCase) throw new Error('Case not found');
    return activeCase;
  }

  async evaluateInvestigation(userId: string, caseId: string, input: any): Promise<any> {
    const currentCase = await this.caseRepository.findById(caseId);
    if (!currentCase) throw new Error('Investigation Case target invalid');

    return {
      success: true,
      scoreReceived: 100,
      passed: true,
      feedback: ['Forensic evaluation setup ready.'],
    };
  }
}