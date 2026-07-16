import { describe, expect, it } from "vitest";
import { evaluate } from "../../../src/engine/RuleEngine";
import { ActionType } from "../../../src/shared/enums";
import type { RuleContext } from "../../../src/engine/EngineTypes";

const baseMission: RuleContext["mission"] = {
  id: "msn_1",
  ambiguous: false,
  evidenceItems: [
    {
      id: "evi_1",
      key: "screenshot-1",
      contentType: "IMAGE" as const,
      confusableWith: ["screenshot-2"],
    },
    {
      id: "evi_2",
      key: "screenshot-2",
      contentType: "IMAGE" as const,
      confusableWith: ["screenshot-1"],
    },
    { id: "evi_3", key: "article-text", contentType: "TEXT" as const, confusableWith: [] },
  ],
  sourceArtifacts: [
    {
      id: "src_1",
      key: "meridian-daily",
      name: "Meridian Daily",
      domain: "meridian-daily.example",
      credibilityMetadata: {},
    },
    {
      id: "src_2",
      key: "capital-tribune",
      name: "Capital Tribune",
      domain: "capital-tribune.example",
      credibilityMetadata: {},
    },
  ],
};

function buildContext(): RuleContext {
  return {
    mission: baseMission,
    actions: [
      {
        sequenceNumber: 1,
        actionType: ActionType.EVIDENCE_EXAMINED,
        evidenceItemId: "evi_1",
        secondEvidenceItemId: null,
        sourceArtifactId: null,
      },
      {
        sequenceNumber: 2,
        actionType: ActionType.EVIDENCE_EXAMINED,
        evidenceItemId: "evi_2",
        secondEvidenceItemId: null,
        sourceArtifactId: null,
      },
      {
        sequenceNumber: 3,
        actionType: ActionType.SOURCE_CHECKED,
        evidenceItemId: null,
        secondEvidenceItemId: null,
        sourceArtifactId: "src_1",
      },
    ],
    textSignals: {
      wordCount: 42,
      mentionsSourceCount: 1,
      hasCausalLanguage: true,
      hasCounterConsideration: false,
      hasHedgingWhereAmbiguous: false,
    },
  };
}

describe("RuleEngine.evaluate — standard-single-source-claim", () => {
  it("is deterministic across repeated evaluations", () => {
    const ctx = buildContext();
    const first = evaluate(ctx, "standard-single-source-claim");
    const second = evaluate(ctx, "standard-single-source-claim");
    expect(second).toEqual(first);
  });

  it("scores Evidence Collection as 2/3 examined", () => {
    // Two-stage rounding by design: evidenceCoverageRule awards
    // round(2/3 * 20) = 13 of 20 points, then the category score is
    // round(13/20 * 100) = 65 — not a naive round(2/3 * 100).
    const output = evaluate(buildContext(), "standard-single-source-claim");
    const evidenceCollection = output.categoryScores.find(
      (c) => c.category === "EVIDENCE_COLLECTION",
    );
    expect(evidenceCollection?.score).toBe(65);
  });

  it("scores Verification Process as 0 when only one source was checked", () => {
    const output = evaluate(buildContext(), "standard-single-source-claim");
    const verification = output.categoryScores.find((c) => c.category === "VERIFICATION_PROCESS");
    expect(verification?.score).toBe(0);
  });

  it("never includes a correct/incorrect verdict field", () => {
    const output = evaluate(buildContext(), "standard-single-source-claim");
    for (const category of output.categoryScores) {
      expect(Object.keys(category)).toEqual(["category", "score", "feedback"]);
    }
  });

  it("caps every category at 40 when below the minimum effort gate", () => {
    const ctx = buildContext();
    const lowEffortCtx: RuleContext = {
      ...ctx,
      actions: ctx.actions.slice(0, 1),
      textSignals: { ...ctx.textSignals, wordCount: 5 },
    };
    const output = evaluate(lowEffortCtx, "standard-single-source-claim");
    for (const category of output.categoryScores) {
      expect(category.score).toBeLessThanOrEqual(40);
    }
  });
});
