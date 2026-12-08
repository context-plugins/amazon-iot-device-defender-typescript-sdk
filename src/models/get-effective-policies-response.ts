import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  effectivePolicyInternalSchema,
  effectivePolicySchema,
  type EffectivePolicy,
} from "./effective-policy.js";

export type GetEffectivePoliciesResponse = {
  effectivePolicies?: EffectivePolicy[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const getEffectivePoliciesResponseProperties: s.Shape<GetEffectivePoliciesResponse> = {
  effectivePolicies: s.optional(s.array(s.lazy(() => effectivePolicyInternalSchema))),
};

export const getEffectivePoliciesResponseInternalSchema: Schema<GetEffectivePoliciesResponse> =
  s.object<GetEffectivePoliciesResponse>(getEffectivePoliciesResponseProperties, {
    additionalProperties: s.json(),
  });

export const getEffectivePoliciesResponseSchema: Schema<GetEffectivePoliciesResponse> = s.lazySchema(() =>
  s.object<GetEffectivePoliciesResponse>(
    {
      ...getEffectivePoliciesResponseProperties,
      effectivePolicies: s.optional(s.array(s.lazy(() => effectivePolicySchema))),
    },
    { additionalProperties: s.json() },
  ),
);
