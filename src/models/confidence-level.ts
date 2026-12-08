import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ConfidenceLevel = {
  Low: "LOW",
  Medium: "MEDIUM",
  High: "HIGH",
} as const;
export type ConfidenceLevel = (typeof ConfidenceLevel)[keyof typeof ConfidenceLevel] | (string & {});

export const confidenceLevelSchema: EnumSchema<ConfidenceLevel> = s.enumOf<ConfidenceLevel>(ConfidenceLevel);
