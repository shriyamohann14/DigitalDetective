import { ALL_SCORE_CATEGORIES } from "../shared/enums";
import { ENGINE_VERSION, MINIMUM_EFFORT_GATE, SCORE_BOUNDS } from "../shared/constants";
import { generateFeedback } from "./FeedbackGenerator";
import { getRuleSet } from "./RuleRegistry";
import { groupByCategory, runRuleSet } from "./RuleExecutor";
import type { CategoryScoreOutput, EngineOutput, RuleContext, RuleResult } from "./EngineTypes";

function sum(values: number[]): number {
  return values.reduce((a, b) => a + b, 0);
}

/**
 * The minimum-effort floor clamp (08-Rule-Engine.md §6). Prevents a
 * low-effort attempt from scoring well on a lucky heuristic match.
 */
function passesMinimumEffort(ctx: RuleContext): boolean {
  return (
    ctx.actions.length >= MINIMUM_EFFORT_GATE.MIN_ACTIONS &&
    ctx.textSignals.wordCount >= MINIMUM_EFFORT_GATE.MIN_WORD_COUNT
  );
}

function scoreForCategory(results: RuleResult[]): number {
  const scoreable = results.filter((r) => r.maxPoints > 0);
  const earned = sum(scoreable.map((r) => r.points));
  const available = sum(scoreable.map((r) => r.maxPoints));
  if (available === 0) {
    return SCORE_BOUNDS.MAX;
  }
  return Math.round((earned / available) * 100);
}

/**
 * Top-level, deterministic evaluation entry point. Same RuleContext in ⇒
 * same EngineOutput out, on any machine, forever (for a fixed engineVersion).
 */
export function evaluate(ctx: RuleContext, ruleSetKey: string): EngineOutput {
  const rules = getRuleSet(ruleSetKey);
  const results = runRuleSet(rules, ctx);
  const byCategory = groupByCategory(results);
  const effortGateMet = passesMinimumEffort(ctx);

  const categoryScores: CategoryScoreOutput[] = ALL_SCORE_CATEGORIES.map((category) => {
    const categoryResults = byCategory[category] ?? [];
    const rawScore = scoreForCategory(categoryResults);
    const score = effortGateMet ? rawScore : Math.min(rawScore, MINIMUM_EFFORT_GATE.CAPPED_SCORE);
    return {
      category,
      score,
      feedback: generateFeedback(category, categoryResults),
    };
  });

  return { categoryScores, engineVersion: ENGINE_VERSION };
}
