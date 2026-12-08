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

export type Criteria = {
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

const criteriaProperties: s.Shape<Criteria> = {
  comparisonOperator: s.optional(s.lazy(() => comparisonOperatorVariantQlcdnbSchema)),
  value: s.optional(s.lazy(() => valueInternalSchema)),
  durationSeconds: s.optional(s.int()),
  consecutiveDatapointsToAlarm: s.optional(s.int()),
  consecutiveDatapointsToClear: s.optional(s.int()),
  statisticalThreshold: s.optional(s.lazy(() => statisticalThresholdVariantRlkkscInternalSchema)),
  mlDetectionConfig: s.optional(s.lazy(() => mlDetectionConfigSchema)),
};

export const criteriaInternalSchema: Schema<Criteria> = s.object<Criteria>(criteriaProperties, {
  additionalProperties: s.json(),
});

export const criteriaSchema: Schema<Criteria> = s.lazySchema(() =>
  s.object<Criteria>(
    {
      ...criteriaProperties,
      value: s.optional(s.lazy(() => valueSchema)),
      consecutiveDatapointsToAlarm: s.optional(s.int().check(s.gte(1), s.lte(10))),
      consecutiveDatapointsToClear: s.optional(s.int().check(s.gte(1), s.lte(10))),
      statisticalThreshold: s.optional(s.lazy(() => statisticalThresholdVariantRlkkscSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
