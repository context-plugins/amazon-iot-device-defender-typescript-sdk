import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** The output from the GetPolicyVersion operation. */
export type GetPolicyVersionResponse = {
  policyArn?: string;
  policyName?: string;
  policyDocument?: string;
  policyVersionId?: string;
  isDefaultVersion?: boolean;
  creationDate?: Date;
  lastModifiedDate?: Date;
  generationId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const getPolicyVersionResponseProperties: s.Shape<GetPolicyVersionResponse> = {
  policyArn: s.optional(s.string()),
  policyName: s.optional(s.string()),
  policyDocument: s.optional(s.string()),
  policyVersionId: s.optional(s.string()),
  isDefaultVersion: s.optional(s.boolean()),
  creationDate: s.optional(s.dateTime()),
  lastModifiedDate: s.optional(s.dateTime()),
  generationId: s.optional(s.string()),
};

export const getPolicyVersionResponseInternalSchema: Schema<GetPolicyVersionResponse> =
  s.object<GetPolicyVersionResponse>(getPolicyVersionResponseProperties, { additionalProperties: s.json() });

export const getPolicyVersionResponseSchema: Schema<GetPolicyVersionResponse> = s.lazySchema(() =>
  s.object<GetPolicyVersionResponse>(
    {
      ...getPolicyVersionResponseProperties,
      policyName: s.optional(s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[\\w+=,.@-]+"))),
      policyDocument: s.optional(
        s.string().check(s.minLength(0), s.maxLength(404600), s.pattern("[\\s\\S]*")),
      ),
      policyVersionId: s.optional(s.string().check(s.pattern("[0-9]+"))),
    },
    { additionalProperties: s.json() },
  ),
);
