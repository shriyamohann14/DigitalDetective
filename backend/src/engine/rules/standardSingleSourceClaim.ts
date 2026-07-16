import { ActionType, ScoreCategory } from "../../shared/enums";
import type { Rule, RuleContext } from "../EngineTypes";

/** Distinct source artifact IDs the player checked (SOURCE_CHECKED actions). */
function checkedSourceIds(ctx: RuleContext): Set<string> {
  return new Set(
    ctx.actions
      .filter((a) => a.actionType === ActionType.SOURCE_CHECKED && a.sourceArtifactId)
      .map((a) => a.sourceArtifactId as string),
  );
}

/** Distinct evidence item IDs the player examined (EVIDENCE_EXAMINED actions). */
function examinedEvidenceIds(ctx: RuleContext): Set<string> {
  return new Set(
    ctx.actions
      .filter((a) => a.actionType === ActionType.EVIDENCE_EXAMINED && a.evidenceItemId)
      .map((a) => a.evidenceItemId as string),
  );
}

export const sourceMetadataCheckedRule: Rule = (ctx) => {
  const totalSources = ctx.mission.sourceArtifacts.length;
  const checked = checkedSourceIds(ctx).size;
  const maxPoints = 25;
  const points = totalSources === 0 ? maxPoints : Math.round((checked / totalSources) * maxPoints);
  return {
    ruleId: "sourceMetadataCheckedRule",
    category: ScoreCategory.SOURCE_VERIFICATION,
    points,
    maxPoints,
    trace: `${checked} of ${totalSources} sources checked`,
    traceData: { checked, totalSources },
  };
};

export const multiSourceCorroborationRule: Rule = (ctx) => {
  const checked = checkedSourceIds(ctx).size;
  const maxPoints = 20;
  const points = checked >= 2 ? maxPoints : 0;
  return {
    ruleId: "multiSourceCorroborationRule",
    category: ScoreCategory.VERIFICATION_PROCESS,
    points,
    maxPoints,
    trace:
      checked >= 2
        ? `${checked} distinct sources checked — corroboration attempted`
        : `Only ${checked} distinct source(s) checked; corroboration requires \u2265 2`,
    traceData: { checked },
  };
};

export const evidenceCoverageRule: Rule = (ctx) => {
  const total = ctx.mission.evidenceItems.length;
  const examined = examinedEvidenceIds(ctx).size;
  const maxPoints = 20;
  const points = total === 0 ? maxPoints : Math.round((examined / total) * maxPoints);
  return {
    ruleId: "evidenceCoverageRule",
    category: ScoreCategory.EVIDENCE_COLLECTION,
    points,
    maxPoints,
    trace: `${examined} of ${total} evidence items examined`,
    traceData: { examined, total },
  };
};

export const confusableEvidenceComparisonRule: Rule = (ctx) => {
  const maxPoints = 20;
  const confusablePairKeys = new Set(
    ctx.mission.evidenceItems
      .filter((e) => e.confusableWith.length > 0)
      .flatMap((e) => e.confusableWith.map((otherKey) => [e.key, otherKey].sort().join("::"))),
  );

  if (confusablePairKeys.size === 0) {
    // No confusable pairs authored for this mission — rule doesn't apply, full credit.
    return {
      ruleId: "confusableEvidenceComparisonRule",
      category: ScoreCategory.OBSERVATION_SKILLS,
      points: maxPoints,
      maxPoints,
      trace: "No confusable evidence pairs in this mission",
    };
  }

  const keyById = new Map(ctx.mission.evidenceItems.map((e) => [e.id, e.key]));
  const comparedPairKeys = new Set(
    ctx.actions
      .filter(
        (a) =>
          a.actionType === ActionType.EVIDENCE_COMPARED &&
          a.evidenceItemId &&
          a.secondEvidenceItemId,
      )
      .map((a) => {
        const k1 = keyById.get(a.evidenceItemId as string);
        const k2 = keyById.get(a.secondEvidenceItemId as string);
        return k1 && k2 ? [k1, k2].sort().join("::") : null;
      })
      .filter((k): k is string => k !== null),
  );

  const matched = [...confusablePairKeys].filter((k) => comparedPairKeys.has(k)).length;
  const points = Math.round((matched / confusablePairKeys.size) * maxPoints);

  return {
    ruleId: "confusableEvidenceComparisonRule",
    category: ScoreCategory.OBSERVATION_SKILLS,
    points,
    maxPoints,
    trace:
      matched > 0
        ? `Compared ${matched} of ${confusablePairKeys.size} confusable evidence pair(s)`
        : "No EVIDENCE_COMPARED action recorded for the confusable pair(s) in this mission",
    traceData: { matched, total: confusablePairKeys.size },
  };
};

export const contextDateCheckRule: Rule = (ctx) => {
  const maxPoints = 15;
  const checkedWithDate = [...checkedSourceIds(ctx)]
    .map((id) => ctx.mission.sourceArtifacts.find((s) => s.id === id))
    .filter((s) => s && s.credibilityMetadata["publishDateAvailable"] !== false).length;
  const totalSources = ctx.mission.sourceArtifacts.length;
  const points =
    totalSources === 0 ? maxPoints : Math.round((checkedWithDate / totalSources) * maxPoints);
  return {
    ruleId: "contextDateCheckRule",
    category: ScoreCategory.CONTEXT_ANALYSIS,
    points,
    maxPoints,
    trace: `${checkedWithDate} of ${totalSources} sources checked with date/context available`,
    traceData: { checkedWithDate, totalSources },
  };
};

export const causalReasoningRule: Rule = (ctx) => {
  const maxPoints = 20;
  const points = ctx.textSignals.hasCausalLanguage ? maxPoints : 5;
  return {
    ruleId: "causalReasoningRule",
    category: ScoreCategory.REASONING_QUALITY,
    points,
    maxPoints,
    trace: ctx.textSignals.hasCausalLanguage
      ? "Causal/comparative language present in justification"
      : "No causal or comparative language detected in justification",
  };
};

export const counterConsiderationRule: Rule = (ctx) => {
  const maxPoints = 20;
  let points = ctx.textSignals.hasCounterConsideration ? maxPoints : 5;
  if (ctx.mission.ambiguous && ctx.textSignals.hasHedgingWhereAmbiguous) {
    points = Math.min(maxPoints, points + 5);
  }
  return {
    ruleId: "counterConsiderationRule",
    category: ScoreCategory.DECISION_JUSTIFICATION,
    points,
    maxPoints,
    trace: ctx.textSignals.hasCounterConsideration
      ? "Justification acknowledges counter-evidence or alternative explanations"
      : "No counter-consideration language found",
  };
};

export const skepticismMarkerRule: Rule = (ctx) => {
  const maxPoints = 15;
  const points =
    ctx.textSignals.hasCounterConsideration || ctx.textSignals.mentionsSourceCount > 0
      ? maxPoints
      : 5;
  return {
    ruleId: "skepticismMarkerRule",
    category: ScoreCategory.CRITICAL_THINKING,
    points,
    maxPoints,
    trace:
      points === maxPoints
        ? "Justification questions or names specific sources rather than asserting without support"
        : "Justification does not reference specific sources or raise questions about them",
  };
};

export const minimumEffortGateRule: Rule = (ctx) => {
  // Informational only — the actual clamp is applied in RuleEngine.ts (§6 of 08-Rule-Engine.md).
  // Kept as a rule so its pass/fail is visible in the trace output for debugging/tests.
  const passed = ctx.actions.length >= 3 && ctx.textSignals.wordCount >= 20;
  return {
    ruleId: "minimumEffortGateRule",
    category: ScoreCategory.EVIDENCE_COLLECTION,
    points: passed ? 0 : 0,
    maxPoints: 0,
    trace: passed
      ? "Minimum effort threshold met"
      : "Below minimum effort threshold — category scores capped",
  };
};

export const STANDARD_SINGLE_SOURCE_CLAIM_RULES: Rule[] = [
  sourceMetadataCheckedRule,
  multiSourceCorroborationRule,
  evidenceCoverageRule,
  confusableEvidenceComparisonRule,
  contextDateCheckRule,
  causalReasoningRule,
  counterConsiderationRule,
  skepticismMarkerRule,
  minimumEffortGateRule,
];
