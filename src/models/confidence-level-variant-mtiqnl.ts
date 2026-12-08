import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The sensitivity of anomalous behavior evaluation. Can be <code>Low</code>, <code>Medium</code>,
 * or <code>High</code>.
 */
export const ConfidenceLevelVariantMtiqnl = {
  Low: "LOW",
  Medium: "MEDIUM",
  High: "HIGH",
} as const;
export type ConfidenceLevelVariantMtiqnl =
  | (typeof ConfidenceLevelVariantMtiqnl)[keyof typeof ConfidenceLevelVariantMtiqnl]
  | (string & {});

export const confidenceLevelVariantMtiqnlSchema: EnumSchema<ConfidenceLevelVariantMtiqnl> =
  s.enumOf<ConfidenceLevelVariantMtiqnl>(ConfidenceLevelVariantMtiqnl);
