import { EngineConfigError } from "../shared/errors/AppError";
import { STANDARD_SINGLE_SOURCE_CLAIM_RULES } from "./rules/standardSingleSourceClaim";
import type { Rule } from "./EngineTypes";

/**
 * Maps Mission.ruleSetKey (05-Database-Design.md §3.6) to an ordered list of
 * pure Rule functions. New case *patterns* require a new entry here — a code
 * change, not a content-only change (07-Investigation-Engine.md §6).
 */
export const RULE_SETS: Record<string, Rule[]> = {
  "standard-single-source-claim": STANDARD_SINGLE_SOURCE_CLAIM_RULES,
};

export function getRuleSet(ruleSetKey: string): Rule[] {
  const set = RULE_SETS[ruleSetKey];
  if (!set) {
    throw new EngineConfigError(`Unknown ruleSetKey: ${ruleSetKey}`);
  }
  return set;
}
