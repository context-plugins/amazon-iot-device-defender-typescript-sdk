import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** The output from the GetPolicy operation. */
export type GetPolicyResponse = {
  policyName?: string;
  policyArn?: string;
  policyDocument?: string;
  defaultVersionId?: string;
  creationDate?: Date;
  lastModifiedDate?: Date;
  generationId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const getPolicyResponseProperties: s.Shape<GetPolicyResponse> = {
  policyName: s.optional(s.string()),
  policyArn: s.optional(s.string()),
  policyDocument: s.optional(s.string()),
  defaultVersionId: s.optional(s.string()),
  creationDate: s.optional(s.dateTime()),
  lastModifiedDate: s.optional(s.dateTime()),
  generationId: s.optional(s.string()),
};

export const getPolicyResponseInternalSchema: Schema<GetPolicyResponse> = s.object<GetPolicyResponse>(
  getPolicyResponseProperties,
  { additionalProperties: s.json() },
);

export const getPolicyResponseSchema: Schema<GetPolicyResponse> = s.lazySchema(() =>
  s.object<GetPolicyResponse>(
    {
      ...getPolicyResponseProperties,
      policyName: s.optional(s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[\\w+=,.@-]+"))),
      policyDocument: s.optional(
        s.string().check(s.minLength(0), s.maxLength(404600), s.pattern("[\\s\\S]*")),
      ),
      defaultVersionId: s.optional(s.string().check(s.pattern("[0-9]+"))),
    },
    { additionalProperties: s.json() },
  ),
);
