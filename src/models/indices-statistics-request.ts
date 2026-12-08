import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IndicesStatisticsRequest = {
  /** The name of the index to search. The default value is <code>AWS_Things</code>. */
  indexName?: string;
  /**
   * The query used to search. You can specify "*" for the query string to get the count of all
   * indexed things in your Amazon Web Services account.
   */
  queryString: string;
  /** The aggregation field name. */
  aggregationField?: string;
  /** The version of the query used to search. */
  queryVersion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const indicesStatisticsRequestProperties: s.Shape<IndicesStatisticsRequest> = {
  indexName: s.optional(s.string()),
  queryString: s.string(),
  aggregationField: s.optional(s.string()),
  queryVersion: s.optional(s.string()),
};

export const indicesStatisticsRequestInternalSchema: Schema<IndicesStatisticsRequest> =
  s.object<IndicesStatisticsRequest>(indicesStatisticsRequestProperties, { additionalProperties: s.json() });

export const indicesStatisticsRequestSchema: Schema<IndicesStatisticsRequest> = s.lazySchema(() =>
  s.object<IndicesStatisticsRequest>(
    {
      ...indicesStatisticsRequestProperties,
      indexName: s.optional(s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+"))),
      queryString: s.string().check(s.minLength(1)),
      aggregationField: s.optional(s.string().check(s.minLength(1))),
    },
    { additionalProperties: s.json() },
  ),
);
