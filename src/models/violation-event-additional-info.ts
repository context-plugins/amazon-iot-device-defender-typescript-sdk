import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  confidenceLevelVariantMtiqnlSchema,
  type ConfidenceLevelVariantMtiqnl,
} from "./confidence-level-variant-mtiqnl.js";

/** The details of a violation event. */
export type ViolationEventAdditionalInfo = {
  confidenceLevel?: ConfidenceLevelVariantMtiqnl;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const violationEventAdditionalInfoSchema: Schema<ViolationEventAdditionalInfo> =
  s.object<ViolationEventAdditionalInfo>(
    {
      confidenceLevel: s.optional(s.lazy(() => confidenceLevelVariantMtiqnlSchema)),
    },
    { additionalProperties: s.json() },
  );
