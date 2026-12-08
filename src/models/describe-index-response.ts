import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  indexStatusDescribeIndexResponseSchema,
  type IndexStatusDescribeIndexResponse,
} from "./index-status-describe-index-response.js";

export type DescribeIndexResponse = {
  indexName?: string;
  indexStatus?: IndexStatusDescribeIndexResponse;
  schema?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const describeIndexResponseProperties: s.Shape<DescribeIndexResponse> = {
  indexName: s.optional(s.string()),
  indexStatus: s.optional(s.lazy(() => indexStatusDescribeIndexResponseSchema)),
  schema: s.optional(s.string()),
};

export const describeIndexResponseInternalSchema: Schema<DescribeIndexResponse> =
  s.object<DescribeIndexResponse>(describeIndexResponseProperties, { additionalProperties: s.json() });

export const describeIndexResponseSchema: Schema<DescribeIndexResponse> = s.lazySchema(() =>
  s.object<DescribeIndexResponse>(
    {
      ...describeIndexResponseProperties,
      indexName: s.optional(s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+"))),
    },
    { additionalProperties: s.json() },
  ),
);
