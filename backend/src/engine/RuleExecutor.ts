import type { Rule, RuleContext, RuleResult } from "./EngineTypes";

/**
 * Runs every rule in a set against a context. Deliberately no try/catch here —
 * a throwing rule must fail the whole evaluation loudly rather than silently
 * producing a partial/incorrect report (08-Rule-Engine.md §4).
 */
export function runRuleSet(rules: Rule[], ctx: RuleContext): RuleResult[] {
  return rules.map((rule) => rule(ctx));
}

export function groupByCategory(results: RuleResult[]): Record<string, RuleResult[]> {
  const grouped: Record<string, RuleResult[]> = {};
  for (const result of results) {
    (grouped[result.category] ??= []).push(result);
  }
  return grouped;
}
