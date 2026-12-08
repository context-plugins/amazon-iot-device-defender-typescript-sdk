import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { policyInternalSchema, policySchema, type Policy } from "./policy.js";

export type ListAttachedPoliciesResponse = {
  policies?: Policy[];
  nextMarker?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listAttachedPoliciesResponseProperties: s.Shape<ListAttachedPoliciesResponse> = {
  policies: s.optional(s.array(s.lazy(() => policyInternalSchema))),
  nextMarker: s.optional(s.string()),
};

export const listAttachedPoliciesResponseInternalSchema: Schema<ListAttachedPoliciesResponse> =
  s.object<ListAttachedPoliciesResponse>(listAttachedPoliciesResponseProperties, {
    additionalProperties: s.json(),
  });

export const listAttachedPoliciesResponseSchema: Schema<ListAttachedPoliciesResponse> = s.lazySchema(() =>
  s.object<ListAttachedPoliciesResponse>(
    {
      ...listAttachedPoliciesResponseProperties,
      policies: s.optional(s.array(s.lazy(() => policySchema))),
      nextMarker: s.optional(s.string().check(s.maxLength(1024), s.pattern("[A-Za-z0-9+/]+={0,2}"))),
    },
    { additionalProperties: s.json() },
  ),
);
