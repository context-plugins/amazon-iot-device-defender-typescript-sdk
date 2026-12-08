import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  confidenceLevelVariantMtiqnlSchema,
  type ConfidenceLevelVariantMtiqnl,
} from "./confidence-level-variant-mtiqnl.js";

export type ViolationEventAdditionalInfoActiveViolation = {
  confidenceLevel?: ConfidenceLevelVariantMtiqnl;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const violationEventAdditionalInfoActiveViolationSchema: Schema<ViolationEventAdditionalInfoActiveViolation> =
  s.object<ViolationEventAdditionalInfoActiveViolation>(
    {
      confidenceLevel: s.optional(s.lazy(() => confidenceLevelVariantMtiqnlSchema)),
    },
    { additionalProperties: s.json() },
  );
