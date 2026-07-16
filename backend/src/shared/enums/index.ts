/**
 * TypeScript mirrors of the Prisma enums (05-Database-Design.md §4).
 * Feature/DTO code imports from here, not @prisma/client, keeping the
 * public API contract decoupled from the ORM (04-Backend-Architecture.md §2.3).
 */
export const Role = {
  PLAYER: "PLAYER",
  INSTRUCTOR: "INSTRUCTOR",
  ADMIN: "ADMIN",
} as const;
export type Role = (typeof Role)[keyof typeof Role];

export const AttemptStatus = {
  IN_PROGRESS: "IN_PROGRESS",
  COMPLETED: "COMPLETED",
  ABANDONED: "ABANDONED",
} as const;
export type AttemptStatus = (typeof AttemptStatus)[keyof typeof AttemptStatus];

export const ActionType = {
  EVIDENCE_EXAMINED: "EVIDENCE_EXAMINED",
  SOURCE_CHECKED: "SOURCE_CHECKED",
  EVIDENCE_COMPARED: "EVIDENCE_COMPARED",
  JUSTIFICATION_SUBMITTED: "JUSTIFICATION_SUBMITTED",
  HINT_VIEWED: "HINT_VIEWED",
  NOTE_TAKEN: "NOTE_TAKEN",
} as const;
export type ActionType = (typeof ActionType)[keyof typeof ActionType];

export const CaseDifficulty = {
  BEGINNER: "BEGINNER",
  INTERMEDIATE: "INTERMEDIATE",
  ADVANCED: "ADVANCED",
} as const;
export type CaseDifficulty = (typeof CaseDifficulty)[keyof typeof CaseDifficulty];

export const EvidenceContentType = {
  TEXT: "TEXT",
  IMAGE: "IMAGE",
  DOCUMENT: "DOCUMENT",
} as const;
export type EvidenceContentType = (typeof EvidenceContentType)[keyof typeof EvidenceContentType];

export const SecurityEventType = {
  LOGIN_FAILURE: "LOGIN_FAILURE",
  TOKEN_REUSE_DETECTED: "TOKEN_REUSE_DETECTED",
  RATE_LIMIT_EXCEEDED: "RATE_LIMIT_EXCEEDED",
  UNAUTHORIZED_ACCESS_ATTEMPT: "UNAUTHORIZED_ACCESS_ATTEMPT",
  PASSWORD_RESET_REQUESTED: "PASSWORD_RESET_REQUESTED",
} as const;
export type SecurityEventType = (typeof SecurityEventType)[keyof typeof SecurityEventType];

export const ScoreCategory = {
  SOURCE_VERIFICATION: "SOURCE_VERIFICATION",
  EVIDENCE_COLLECTION: "EVIDENCE_COLLECTION",
  CONTEXT_ANALYSIS: "CONTEXT_ANALYSIS",
  OBSERVATION_SKILLS: "OBSERVATION_SKILLS",
  CRITICAL_THINKING: "CRITICAL_THINKING",
  REASONING_QUALITY: "REASONING_QUALITY",
  VERIFICATION_PROCESS: "VERIFICATION_PROCESS",
  DECISION_JUSTIFICATION: "DECISION_JUSTIFICATION",
} as const;
export type ScoreCategory = (typeof ScoreCategory)[keyof typeof ScoreCategory];

export const ALL_SCORE_CATEGORIES: ScoreCategory[] = Object.values(ScoreCategory);
