/**
 * Static, versioned lexicons used only by reasoningEvaluator.ts to derive
 * deterministic text signals from a player's justification. NOT NLP, NOT AI —
 * fixed substring lists (07-Investigation-Engine.md §5).
 *
 * Any change here changes scoring behavior and must bump ENGINE_VERSION
 * (08-Rule-Engine.md §4).
 */
export const CAUSAL_CONNECTORS = [
  "because",
  "since",
  "therefore",
  "this suggests",
  "as a result",
  "which means",
  "this indicates",
];

export const COUNTER_CONSIDERATION_MARKERS = [
  "however",
  "on the other hand",
  "although",
  "despite",
  "it's also possible",
  "that said",
  "but it's worth noting",
];

export const HEDGING_MARKERS = [
  "might",
  "could",
  "it's unclear",
  "not certain",
  "possibly",
  "may be",
];

export const COMMON_PASSWORD_DENYLIST = new Set([
  "password",
  "password1",
  "12345678",
  "123456789",
  "qwertyui",
  "letmein1",
  "iloveyou",
  "admin1234",
]);
