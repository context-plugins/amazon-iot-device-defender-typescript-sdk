import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListDimensionsResponse = {
  dimensionNames?: string[];
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listDimensionsResponseProperties: s.Shape<ListDimensionsResponse> = {
  dimensionNames: s.optional(s.array(s.string())),
  nextToken: s.optional(s.string()),
};

export const listDimensionsResponseInternalSchema: Schema<ListDimensionsResponse> =
  s.object<ListDimensionsResponse>(listDimensionsResponseProperties, { additionalProperties: s.json() });

export const listDimensionsResponseSchema: Schema<ListDimensionsResponse> = s.lazySchema(() =>
  s.object<ListDimensionsResponse>(
    {
      ...listDimensionsResponseProperties,
      dimensionNames: s.optional(
        s.array(s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+"))),
      ),
    },
    { additionalProperties: s.json() },
  ),
);
