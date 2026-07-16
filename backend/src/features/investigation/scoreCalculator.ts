import type { CategoryScoreOutput } from "../../engine/EngineTypes";

/**
 * v1 default: equal weighting across all 8 categories (08-Rule-Engine.md §5).
 * Kept separate from RuleEngine.ts so the aggregate formula is independently
 * auditable and unit-testable (FR-REPORT-06).
 */
export function calculateAggregateScore(categoryScores: CategoryScoreOutput[]): number {
  if (categoryScores.length === 0) {
    return 0;
  }
  const total = categoryScores.reduce((acc, c) => acc + c.score, 0);
  return Math.round(total / categoryScores.length);
}
