import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TermsAggregationBucketsAggregationType = {
  maxBuckets?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const termsAggregationBucketsAggregationTypeProperties: s.Shape<TermsAggregationBucketsAggregationType> = {
  maxBuckets: s.optional(s.int()),
};

export const termsAggregationBucketsAggregationTypeInternalSchema: Schema<TermsAggregationBucketsAggregationType> =
  s.object<TermsAggregationBucketsAggregationType>(termsAggregationBucketsAggregationTypeProperties, {
    additionalProperties: s.json(),
  });

export const termsAggregationBucketsAggregationTypeSchema: Schema<TermsAggregationBucketsAggregationType> =
  s.lazySchema(() =>
    s.object<TermsAggregationBucketsAggregationType>(
      {
        ...termsAggregationBucketsAggregationTypeProperties,
        maxBuckets: s.optional(s.int().check(s.gte(1), s.lte(10000))),
      },
      { additionalProperties: s.json() },
    ),
  );
