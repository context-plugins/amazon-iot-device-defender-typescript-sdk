import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { policyInternalSchema, policySchema, type Policy } from "./policy.js";

/** The output from the ListPrincipalPolicies operation. */
export type ListPrincipalPoliciesResponse = {
  policies?: Policy[];
  nextMarker?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listPrincipalPoliciesResponseProperties: s.Shape<ListPrincipalPoliciesResponse> = {
  policies: s.optional(s.array(s.lazy(() => policyInternalSchema))),
  nextMarker: s.optional(s.string()),
};

export const listPrincipalPoliciesResponseInternalSchema: Schema<ListPrincipalPoliciesResponse> =
  s.object<ListPrincipalPoliciesResponse>(listPrincipalPoliciesResponseProperties, {
    additionalProperties: s.json(),
  });

export const listPrincipalPoliciesResponseSchema: Schema<ListPrincipalPoliciesResponse> = s.lazySchema(() =>
  s.object<ListPrincipalPoliciesResponse>(
    {
      ...listPrincipalPoliciesResponseProperties,
      policies: s.optional(s.array(s.lazy(() => policySchema))),
      nextMarker: s.optional(s.string().check(s.maxLength(1024), s.pattern("[A-Za-z0-9+/]+={0,2}"))),
    },
    { additionalProperties: s.json() },
  ),
);
