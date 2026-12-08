import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * Performs an aggregation that will return a list of buckets. The list of buckets is a ranked list
 * of the number of occurrences of an aggregation field value.
 */
export type TermsAggregation = {
  maxBuckets?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const termsAggregationProperties: s.Shape<TermsAggregation> = {
  maxBuckets: s.optional(s.int()),
};

export const termsAggregationInternalSchema: Schema<TermsAggregation> = s.object<TermsAggregation>(
  termsAggregationProperties,
  { additionalProperties: s.json() },
);

export const termsAggregationSchema: Schema<TermsAggregation> = s.lazySchema(() =>
  s.object<TermsAggregation>(
    {
      ...termsAggregationProperties,
      maxBuckets: s.optional(s.int().check(s.gte(1), s.lte(10000))),
    },
    { additionalProperties: s.json() },
  ),
);
