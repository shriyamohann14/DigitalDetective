import { CaseDifficulty, EvidenceType, UserCaseStatus } from './case.types';

export interface SubmitAnswerInput {
  answers: {
    targetField: string;
    submittedValue: string;
  }[];
}

export interface CaseResponseDTO {
  id: string;
  title: string;
  description: string;
  difficulty: CaseDifficulty;
  points: number;
  evidenceUrl: string;
  evidenceType: EvidenceType;
}

export interface EvaluationResultDTO {
  success: boolean;
  scoreReceived: number;
  passed: boolean;
  feedback: string[];
}