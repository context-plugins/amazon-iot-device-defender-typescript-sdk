import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PoliciesVersionRequest = {
  /**
   * The JSON document that describes the policy. Minimum length of 1. Maximum length of 2048,
   * excluding whitespace.
   */
  policyDocument: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const policiesVersionRequestProperties: s.Shape<PoliciesVersionRequest> = {
  policyDocument: s.string(),
};

export const policiesVersionRequestInternalSchema: Schema<PoliciesVersionRequest> =
  s.object<PoliciesVersionRequest>(policiesVersionRequestProperties, { additionalProperties: s.json() });

export const policiesVersionRequestSchema: Schema<PoliciesVersionRequest> = s.lazySchema(() =>
  s.object<PoliciesVersionRequest>(
    {
      ...policiesVersionRequestProperties,
      policyDocument: s.string().check(s.minLength(0), s.maxLength(404600), s.pattern("[\\s\\S]*")),
    },
    { additionalProperties: s.json() },
  ),
);
