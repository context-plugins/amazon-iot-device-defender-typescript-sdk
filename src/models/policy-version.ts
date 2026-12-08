import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Describes a policy version. */
export type PolicyVersion = {
  versionId?: string;
  isDefaultVersion?: boolean;
  createDate?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const policyVersionProperties: s.Shape<PolicyVersion> = {
  versionId: s.optional(s.string()),
  isDefaultVersion: s.optional(s.boolean()),
  createDate: s.optional(s.dateTime()),
};

export const policyVersionInternalSchema: Schema<PolicyVersion> = s.object<PolicyVersion>(
  policyVersionProperties,
  { additionalProperties: s.json() },
);

export const policyVersionSchema: Schema<PolicyVersion> = s.lazySchema(() =>
  s.object<PolicyVersion>(
    {
      ...policyVersionProperties,
      versionId: s.optional(s.string().check(s.pattern("[0-9]+"))),
    },
    { additionalProperties: s.json() },
  ),
);
