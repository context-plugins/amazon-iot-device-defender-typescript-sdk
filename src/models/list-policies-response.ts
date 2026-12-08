import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { policyInternalSchema, policySchema, type Policy } from "./policy.js";

/** The output from the ListPolicies operation. */
export type ListPoliciesResponse = {
  policies?: Policy[];
  nextMarker?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listPoliciesResponseProperties: s.Shape<ListPoliciesResponse> = {
  policies: s.optional(s.array(s.lazy(() => policyInternalSchema))),
  nextMarker: s.optional(s.string()),
};

export const listPoliciesResponseInternalSchema: Schema<ListPoliciesResponse> =
  s.object<ListPoliciesResponse>(listPoliciesResponseProperties, { additionalProperties: s.json() });

export const listPoliciesResponseSchema: Schema<ListPoliciesResponse> = s.lazySchema(() =>
  s.object<ListPoliciesResponse>(
    {
      ...listPoliciesResponseProperties,
      policies: s.optional(s.array(s.lazy(() => policySchema))),
      nextMarker: s.optional(s.string().check(s.maxLength(1024), s.pattern("[A-Za-z0-9+/]+={0,2}"))),
    },
    { additionalProperties: s.json() },
  ),
);
