import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** The policy that has the effect on the authorization results. */
export type EffectivePolicy = {
  policyName?: string;
  policyArn?: string;
  policyDocument?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const effectivePolicyProperties: s.Shape<EffectivePolicy> = {
  policyName: s.optional(s.string()),
  policyArn: s.optional(s.string()),
  policyDocument: s.optional(s.string()),
};

export const effectivePolicyInternalSchema: Schema<EffectivePolicy> = s.object<EffectivePolicy>(
  effectivePolicyProperties,
  { additionalProperties: s.json() },
);

export const effectivePolicySchema: Schema<EffectivePolicy> = s.lazySchema(() =>
  s.object<EffectivePolicy>(
    {
      ...effectivePolicyProperties,
      policyName: s.optional(s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[\\w+=,.@-]+"))),
      policyDocument: s.optional(
        s.string().check(s.minLength(0), s.maxLength(404600), s.pattern("[\\s\\S]*")),
      ),
    },
    { additionalProperties: s.json() },
  ),
);
