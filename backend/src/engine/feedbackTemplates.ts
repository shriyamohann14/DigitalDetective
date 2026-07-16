import type { RuleResult } from "./EngineTypes";

/**
 * Deterministic template lookup, never free-text generation
 * (08-Rule-Engine.md §7). Each entry describes how to phrase a rule's
 * outcome for the report; placeholders are filled from RuleResult.traceData.
 */
interface FeedbackTemplate {
  ruleId: string;
  onFullCredit: (r: RuleResult) => string;
  onPartialOrZero: (r: RuleResult) => string;
}

const TEMPLATES: FeedbackTemplate[] = [
  {
    ruleId: "sourceMetadataCheckedRule",
    onFullCredit: () =>
      "You checked every available source for author and publish date before relying on it.",
    onPartialOrZero: (r) =>
      `You checked ${r.traceData?.checked ?? 0} of ${r.traceData?.totalSources ?? 0} available sources for basic credibility signals before referencing them.`,
  },
  {
    ruleId: "multiSourceCorroborationRule",
    onFullCredit: () => "You corroborated the claim against more than one independent source.",
    onPartialOrZero: () =>
      "You relied on a single source. Checking a second, independent source strengthens verification.",
  },
  {
    ruleId: "evidenceCoverageRule",
    onFullCredit: () => "You examined all available evidence before forming a conclusion.",
    onPartialOrZero: (r) =>
      `You examined ${r.traceData?.examined ?? 0} of ${r.traceData?.total ?? 0} evidence items. Reviewing the remaining items may reveal details relevant to your conclusion.`,
  },
  {
    ruleId: "confusableEvidenceComparisonRule",
    onFullCredit: () => "You compared evidence items that were easy to mistake for one another.",
    onPartialOrZero: () =>
      "Some evidence items in this case were easy to confuse. Directly comparing similar-looking items helps catch subtle differences.",
  },
  {
    ruleId: "contextDateCheckRule",
    onFullCredit: () => "You considered when sources were published, not just what they said.",
    onPartialOrZero: () =>
      "Checking publish dates and context can change how a piece of evidence should be read.",
  },
  {
    ruleId: "causalReasoningRule",
    onFullCredit: () => "Your justification explains why the evidence supports your conclusion.",
    onPartialOrZero: () =>
      "Your justification could more clearly explain why the evidence leads to your conclusion.",
  },
  {
    ruleId: "counterConsiderationRule",
    onFullCredit: () => "You acknowledged counter-evidence or alternative explanations.",
    onPartialOrZero: () =>
      "Consider addressing what might contradict your conclusion, or acknowledging remaining uncertainty.",
  },
  {
    ruleId: "skepticismMarkerRule",
    onFullCredit: () =>
      "You questioned or specifically named sources rather than treating them as automatically credible.",
    onPartialOrZero: () =>
      "Naming and questioning specific sources in your justification shows stronger critical thinking.",
  },
];

export function feedbackForRule(result: RuleResult): string {
  const template = TEMPLATES.find((t) => t.ruleId === result.ruleId);
  if (!template) {
    return result.trace;
  } // fallback: raw trace string, still deterministic
  return result.points >= result.maxPoints && result.maxPoints > 0
    ? template.onFullCredit(result)
    : template.onPartialOrZero(result);
}
