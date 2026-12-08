import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  confidenceLevelVariantMtiqnlSchema,
  type ConfidenceLevelVariantMtiqnl,
} from "./confidence-level-variant-mtiqnl.js";

export type MlDetectionConfig = {
  confidenceLevel: ConfidenceLevelVariantMtiqnl;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mlDetectionConfigSchema: Schema<MlDetectionConfig> = s.object<MlDetectionConfig>(
  {
    confidenceLevel: confidenceLevelVariantMtiqnlSchema,
  },
  { additionalProperties: s.json() },
);
