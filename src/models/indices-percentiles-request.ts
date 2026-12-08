import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IndicesPercentilesRequest = {
  /** The name of the index to search. */
  indexName?: string;
  /** The search query string. */
  queryString: string;
  /** The field to aggregate. */
  aggregationField?: string;
  /** The query version. */
  queryVersion?: string;
  /** The percentile groups returned. */
  percents?: number[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const indicesPercentilesRequestProperties: s.Shape<IndicesPercentilesRequest> = {
  indexName: s.optional(s.string()),
  queryString: s.string(),
  aggregationField: s.optional(s.string()),
  queryVersion: s.optional(s.string()),
  percents: s.optional(s.array(s.float64())),
};

export const indicesPercentilesRequestInternalSchema: Schema<IndicesPercentilesRequest> =
  s.object<IndicesPercentilesRequest>(indicesPercentilesRequestProperties, {
    additionalProperties: s.json(),
  });

export const indicesPercentilesRequestSchema: Schema<IndicesPercentilesRequest> = s.lazySchema(() =>
  s.object<IndicesPercentilesRequest>(
    {
      ...indicesPercentilesRequestProperties,
      indexName: s.optional(s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+"))),
      queryString: s.string().check(s.minLength(1)),
      aggregationField: s.optional(s.string().check(s.minLength(1))),
      percents: s.optional(s.array(s.float64().check(s.gte(0), s.lte(100)))),
    },
    { additionalProperties: s.json() },
  ),
);
