import type { ActionType, EvidenceContentType, ScoreCategory } from "../shared/enums";

export interface NormalizedAction {
  sequenceNumber: number;
  actionType: ActionType;
  evidenceItemId: string | null;
  secondEvidenceItemId: string | null;
  sourceArtifactId: string | null;
}

export interface EvidenceItemSnapshot {
  id: string;
  key: string;
  contentType: EvidenceContentType;
  /** Authoring hint: keys of evidence items this one is easily confused with. */
  confusableWith: string[];
}

export interface SourceArtifactSnapshot {
  id: string;
  key: string;
  name: string;
  domain: string | null;
  credibilityMetadata: Record<string, unknown>;
}

export interface MissionSnapshot {
  id: string;
  /** Whether this mission is authored as genuinely ambiguous (07-Investigation-Engine.md §5). */
  ambiguous: boolean;
  evidenceItems: EvidenceItemSnapshot[];
  sourceArtifacts: SourceArtifactSnapshot[];
}

export interface ReasoningTextSignals {
  wordCount: number;
  mentionsSourceCount: number;
  hasCausalLanguage: boolean;
  hasCounterConsideration: boolean;
  hasHedgingWhereAmbiguous: boolean;
}

/**
 * Everything a Rule is allowed to see. A Rule must be a pure function of
 * exactly this object — no Date.now(), no Math.random(), no I/O
 * (08-Rule-Engine.md §2).
 */
export interface RuleContext {
  readonly actions: ReadonlyArray<NormalizedAction>;
  readonly mission: Readonly<MissionSnapshot>;
  readonly textSignals: Readonly<ReasoningTextSignals>;
}

export interface RuleResult {
  ruleId: string;
  category: ScoreCategory;
  points: number;
  maxPoints: number;
  trace: string;
  traceData?: Record<string, string | number>;
}

export type Rule = (ctx: RuleContext) => RuleResult;

export interface CategoryScoreOutput {
  category: ScoreCategory;
  score: number;
  feedback: string;
}

export interface EngineOutput {
  categoryScores: CategoryScoreOutput[];
  engineVersion: string;
}
