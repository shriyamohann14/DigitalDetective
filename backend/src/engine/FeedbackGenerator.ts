import type { ScoreCategory } from "../shared/enums";
import { feedbackForRule } from "./feedbackTemplates";
import type { RuleResult } from "./EngineTypes";

/**
 * Composes the feedback string for a category from its rules' results.
 * Pure lookup-and-join — see 08-Rule-Engine.md §7.
 */
export function generateFeedback(_category: ScoreCategory, results: RuleResult[]): string {
  if (results.length === 0) {
    return "No specific feedback available for this category.";
  }
  return results
    .filter((r) => r.maxPoints > 0) // exclude informational-only rules like minimumEffortGateRule
    .map(feedbackForRule)
    .join(" ");
}
