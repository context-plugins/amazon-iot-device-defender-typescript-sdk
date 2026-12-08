import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IndicesCardinalityRequest = {
  /** The name of the index to search. */
  indexName?: string;
  /** The search query string. */
  queryString: string;
  /** The field to aggregate. */
  aggregationField?: string;
  /** The query version. */
  queryVersion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const indicesCardinalityRequestProperties: s.Shape<IndicesCardinalityRequest> = {
  indexName: s.optional(s.string()),
  queryString: s.string(),
  aggregationField: s.optional(s.string()),
  queryVersion: s.optional(s.string()),
};

export const indicesCardinalityRequestInternalSchema: Schema<IndicesCardinalityRequest> =
  s.object<IndicesCardinalityRequest>(indicesCardinalityRequestProperties, {
    additionalProperties: s.json(),
  });

export const indicesCardinalityRequestSchema: Schema<IndicesCardinalityRequest> = s.lazySchema(() =>
  s.object<IndicesCardinalityRequest>(
    {
      ...indicesCardinalityRequestProperties,
      indexName: s.optional(s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+"))),
      queryString: s.string().check(s.minLength(1)),
      aggregationField: s.optional(s.string().check(s.minLength(1))),
    },
    { additionalProperties: s.json() },
  ),
);
