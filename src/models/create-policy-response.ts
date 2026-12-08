import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** The output from the CreatePolicy operation. */
export type CreatePolicyResponse = {
  policyName?: string;
  policyArn?: string;
  policyDocument?: string;
  policyVersionId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const createPolicyResponseProperties: s.Shape<CreatePolicyResponse> = {
  policyName: s.optional(s.string()),
  policyArn: s.optional(s.string()),
  policyDocument: s.optional(s.string()),
  policyVersionId: s.optional(s.string()),
};

export const createPolicyResponseInternalSchema: Schema<CreatePolicyResponse> =
  s.object<CreatePolicyResponse>(createPolicyResponseProperties, { additionalProperties: s.json() });

export const createPolicyResponseSchema: Schema<CreatePolicyResponse> = s.lazySchema(() =>
  s.object<CreatePolicyResponse>(
    {
      ...createPolicyResponseProperties,
      policyName: s.optional(s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[\\w+=,.@-]+"))),
      policyDocument: s.optional(
        s.string().check(s.minLength(0), s.maxLength(404600), s.pattern("[\\s\\S]*")),
      ),
      policyVersionId: s.optional(s.string().check(s.pattern("[0-9]+"))),
    },
    { additionalProperties: s.json() },
  ),
);
