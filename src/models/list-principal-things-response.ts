import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** The output from the ListPrincipalThings operation. */
export type ListPrincipalThingsResponse = {
  things?: string[];
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listPrincipalThingsResponseProperties: s.Shape<ListPrincipalThingsResponse> = {
  things: s.optional(s.array(s.string())),
  nextToken: s.optional(s.string()),
};

export const listPrincipalThingsResponseInternalSchema: Schema<ListPrincipalThingsResponse> =
  s.object<ListPrincipalThingsResponse>(listPrincipalThingsResponseProperties, {
    additionalProperties: s.json(),
  });

export const listPrincipalThingsResponseSchema: Schema<ListPrincipalThingsResponse> = s.lazySchema(() =>
  s.object<ListPrincipalThingsResponse>(
    {
      ...listPrincipalThingsResponseProperties,
      things: s.optional(
        s.array(s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+"))),
      ),
    },
    { additionalProperties: s.json() },
  ),
);
