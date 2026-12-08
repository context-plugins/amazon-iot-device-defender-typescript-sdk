import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListIndicesResponse = {
  indexNames?: string[];
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listIndicesResponseProperties: s.Shape<ListIndicesResponse> = {
  indexNames: s.optional(s.array(s.string())),
  nextToken: s.optional(s.string()),
};

export const listIndicesResponseInternalSchema: Schema<ListIndicesResponse> = s.object<ListIndicesResponse>(
  listIndicesResponseProperties,
  { additionalProperties: s.json() },
);

export const listIndicesResponseSchema: Schema<ListIndicesResponse> = s.lazySchema(() =>
  s.object<ListIndicesResponse>(
    {
      ...listIndicesResponseProperties,
      indexNames: s.optional(
        s.array(s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+"))),
      ),
    },
    { additionalProperties: s.json() },
  ),
);
