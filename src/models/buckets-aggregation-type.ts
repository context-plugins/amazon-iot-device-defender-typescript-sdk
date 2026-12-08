import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  termsAggregationBucketsAggregationTypeInternalSchema,
  termsAggregationBucketsAggregationTypeSchema,
  type TermsAggregationBucketsAggregationType,
} from "./terms-aggregation-buckets-aggregation-type.js";

/** The type of bucketed aggregation performed. */
export type BucketsAggregationType = {
  termsAggregation?: TermsAggregationBucketsAggregationType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const bucketsAggregationTypeProperties: s.Shape<BucketsAggregationType> = {
  termsAggregation: s.optional(s.lazy(() => termsAggregationBucketsAggregationTypeInternalSchema)),
};

export const bucketsAggregationTypeInternalSchema: Schema<BucketsAggregationType> =
  s.object<BucketsAggregationType>(bucketsAggregationTypeProperties, { additionalProperties: s.json() });

export const bucketsAggregationTypeSchema: Schema<BucketsAggregationType> = s.lazySchema(() =>
  s.object<BucketsAggregationType>(
    {
      ...bucketsAggregationTypeProperties,
      termsAggregation: s.optional(s.lazy(() => termsAggregationBucketsAggregationTypeSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
