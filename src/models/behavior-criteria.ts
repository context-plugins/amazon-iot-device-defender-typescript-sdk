import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  comparisonOperatorVariantQlcdnbSchema,
  type ComparisonOperatorVariantQlcdnb,
} from "./comparison-operator-variant-qlcdnb.js";
import { mlDetectionConfigSchema, type MlDetectionConfig } from "./ml-detection-config.js";
import {
  statisticalThresholdVariantRlkkscInternalSchema,
  statisticalThresholdVariantRlkkscSchema,
  type StatisticalThresholdVariantRlkksc,
} from "./statistical-threshold-variant-rlkksc.js";
import { valueInternalSchema, valueSchema, type Value } from "./value.js";

/** The criteria by which the behavior is determined to be normal. */
export type BehaviorCriteria = {
  comparisonOperator?: ComparisonOperatorVariantQlcdnb;
  value?: Value;
  durationSeconds?: number;
  consecutiveDatapointsToAlarm?: number;
  consecutiveDatapointsToClear?: number;
  statisticalThreshold?: StatisticalThresholdVariantRlkksc;
  mlDetectionConfig?: MlDetectionConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const behaviorCriteriaProperties: s.Shape<BehaviorCriteria> = {
  comparisonOperator: s.optional(s.lazy(() => comparisonOperatorVariantQlcdnbSchema)),
  value: s.optional(s.lazy(() => valueInternalSchema)),
  durationSeconds: s.optional(s.int()),
  consecutiveDatapointsToAlarm: s.optional(s.int()),
  consecutiveDatapointsToClear: s.optional(s.int()),
  statisticalThreshold: s.optional(s.lazy(() => statisticalThresholdVariantRlkkscInternalSchema)),
  mlDetectionConfig: s.optional(s.lazy(() => mlDetectionConfigSchema)),
};

export const behaviorCriteriaInternalSchema: Schema<BehaviorCriteria> = s.object<BehaviorCriteria>(
  behaviorCriteriaProperties,
  { additionalProperties: s.json() },
);

export const behaviorCriteriaSchema: Schema<BehaviorCriteria> = s.lazySchema(() =>
  s.object<BehaviorCriteria>(
    {
      ...behaviorCriteriaProperties,
      value: s.optional(s.lazy(() => valueSchema)),
      consecutiveDatapointsToAlarm: s.optional(s.int().check(s.gte(1), s.lte(10))),
      consecutiveDatapointsToClear: s.optional(s.int().check(s.gte(1), s.lte(10))),
      statisticalThreshold: s.optional(s.lazy(() => statisticalThresholdVariantRlkkscSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
