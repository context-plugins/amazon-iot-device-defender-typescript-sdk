import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** The output from the ListPolicyPrincipals operation. */
export type ListPolicyPrincipalsResponse = {
  principals?: string[];
  nextMarker?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listPolicyPrincipalsResponseProperties: s.Shape<ListPolicyPrincipalsResponse> = {
  principals: s.optional(s.array(s.string())),
  nextMarker: s.optional(s.string()),
};

export const listPolicyPrincipalsResponseInternalSchema: Schema<ListPolicyPrincipalsResponse> =
  s.object<ListPolicyPrincipalsResponse>(listPolicyPrincipalsResponseProperties, {
    additionalProperties: s.json(),
  });

export const listPolicyPrincipalsResponseSchema: Schema<ListPolicyPrincipalsResponse> = s.lazySchema(() =>
  s.object<ListPolicyPrincipalsResponse>(
    {
      ...listPolicyPrincipalsResponseProperties,
      nextMarker: s.optional(s.string().check(s.maxLength(1024), s.pattern("[A-Za-z0-9+/]+={0,2}"))),
    },
    { additionalProperties: s.json() },
  ),
);
