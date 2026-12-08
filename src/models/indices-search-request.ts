import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IndicesSearchRequest = {
  /** The search index name. */
  indexName?: string;
  /**
   * The search query string. For more information about the search query syntax, see <a
   * href="https://docs.aws.amazon.com/iot/latest/developerguide/query-syntax.html">Query
   * syntax</a>.
   */
  queryString: string;
  /**
   * The token used to get the next set of results, or <code>null</code> if there are no additional
   * results.
   */
  nextToken?: string;
  /** The maximum number of results to return at one time. */
  maxResults?: number;
  /** The query version. */
  queryVersion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const indicesSearchRequestProperties: s.Shape<IndicesSearchRequest> = {
  indexName: s.optional(s.string()),
  queryString: s.string(),
  nextToken: s.optional(s.string()),
  maxResults: s.optional(s.int()),
  queryVersion: s.optional(s.string()),
};

export const indicesSearchRequestInternalSchema: Schema<IndicesSearchRequest> =
  s.object<IndicesSearchRequest>(indicesSearchRequestProperties, { additionalProperties: s.json() });

export const indicesSearchRequestSchema: Schema<IndicesSearchRequest> = s.lazySchema(() =>
  s.object<IndicesSearchRequest>(
    {
      ...indicesSearchRequestProperties,
      indexName: s.optional(s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+"))),
      queryString: s.string().check(s.minLength(1)),
      maxResults: s.optional(s.int().check(s.gte(1), s.lte(500))),
    },
    { additionalProperties: s.json() },
  ),
);
