import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bucketsAggregationTypeInternalSchema,
  bucketsAggregationTypeSchema,
  type BucketsAggregationType,
} from "./buckets-aggregation-type.js";

export type IndicesBucketsRequest = {
  /** The name of the index to search. */
  indexName?: string;
  /** The search query string. */
  queryString: string;
  /** The aggregation field. */
  aggregationField: string;
  /** The version of the query. */
  queryVersion?: string;
  /** The type of bucketed aggregation performed. */
  bucketsAggregationType: BucketsAggregationType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const indicesBucketsRequestProperties: s.Shape<IndicesBucketsRequest> = {
  indexName: s.optional(s.string()),
  queryString: s.string(),
  aggregationField: s.string(),
  queryVersion: s.optional(s.string()),
  bucketsAggregationType: bucketsAggregationTypeInternalSchema,
};

export const indicesBucketsRequestInternalSchema: Schema<IndicesBucketsRequest> =
  s.object<IndicesBucketsRequest>(indicesBucketsRequestProperties, { additionalProperties: s.json() });

export const indicesBucketsRequestSchema: Schema<IndicesBucketsRequest> = s.lazySchema(() =>
  s.object<IndicesBucketsRequest>(
    {
      ...indicesBucketsRequestProperties,
      indexName: s.optional(s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+"))),
      queryString: s.string().check(s.minLength(1)),
      aggregationField: s.string().check(s.minLength(1)),
      bucketsAggregationType: bucketsAggregationTypeSchema,
    },
    { additionalProperties: s.json() },
  ),
);
