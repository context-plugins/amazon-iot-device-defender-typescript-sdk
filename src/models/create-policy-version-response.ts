import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** The output of the CreatePolicyVersion operation. */
export type CreatePolicyVersionResponse = {
  policyArn?: string;
  policyDocument?: string;
  policyVersionId?: string;
  isDefaultVersion?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const createPolicyVersionResponseProperties: s.Shape<CreatePolicyVersionResponse> = {
  policyArn: s.optional(s.string()),
  policyDocument: s.optional(s.string()),
  policyVersionId: s.optional(s.string()),
  isDefaultVersion: s.optional(s.boolean()),
};

export const createPolicyVersionResponseInternalSchema: Schema<CreatePolicyVersionResponse> =
  s.object<CreatePolicyVersionResponse>(createPolicyVersionResponseProperties, {
    additionalProperties: s.json(),
  });

export const createPolicyVersionResponseSchema: Schema<CreatePolicyVersionResponse> = s.lazySchema(() =>
  s.object<CreatePolicyVersionResponse>(
    {
      ...createPolicyVersionResponseProperties,
      policyDocument: s.optional(
        s.string().check(s.minLength(0), s.maxLength(404600), s.pattern("[\\s\\S]*")),
      ),
      policyVersionId: s.optional(s.string().check(s.pattern("[0-9]+"))),
    },
    { additionalProperties: s.json() },
  ),
);
