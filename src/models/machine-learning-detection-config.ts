import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  confidenceLevelVariantMtiqnlSchema,
  type ConfidenceLevelVariantMtiqnl,
} from "./confidence-level-variant-mtiqnl.js";

/** The configuration of an ML Detect Security Profile. */
export type MachineLearningDetectionConfig = {
  confidenceLevel: ConfidenceLevelVariantMtiqnl;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const machineLearningDetectionConfigSchema: Schema<MachineLearningDetectionConfig> =
  s.object<MachineLearningDetectionConfig>(
    {
      confidenceLevel: confidenceLevelVariantMtiqnlSchema,
    },
    { additionalProperties: s.json() },
  );
