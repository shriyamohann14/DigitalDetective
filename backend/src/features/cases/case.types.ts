export type CaseDifficulty = 'EASY' | 'MEDIUM' | 'HARD';
export type EvidenceType = 'IMAGE' | 'VIDEO' | 'AUDIO' | 'ARTICLE';
export type UserCaseStatus = 'LOCKED' | 'IN_PROGRESS' | 'COMPLETED' | 'FAILED';

export interface Case {
  id: string;
  title: string;
  description: string;
  difficulty: CaseDifficulty;
  points: number;
  evidenceUrl: string;
  evidenceType: EvidenceType;
  // Rule specification structured dynamically or via strict keys
  validationRules: string; // Stored as JSON string in DB for deterministic evaluation
  createdAt: Date;
}

export interface UserCase {
  id: string;
  userId: string;
  caseId: string;
  status: UserCaseStatus;
  scoreAwarded: number;
  attempts: number;
}

// Detective Deterministic Rule Matcher Format
export interface DeterministicRule {
  targetField: 'metadata' | 'source' | 'manipulation_type' | 'multiple_choice';
  expectedValue: string;
  weight: number; // Percentage or fraction of total points
}