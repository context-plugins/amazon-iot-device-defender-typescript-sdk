import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { bucketSchema, type Bucket } from "./bucket.js";

export type GetBucketsAggregationResponse = {
  totalCount?: number;
  buckets?: Bucket[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getBucketsAggregationResponseSchema: Schema<GetBucketsAggregationResponse> =
  s.object<GetBucketsAggregationResponse>(
    {
      totalCount: s.optional(s.int()),
      buckets: s.optional(s.array(s.lazy(() => bucketSchema))),
    },
    { additionalProperties: s.json() },
  );
