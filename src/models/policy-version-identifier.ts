import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Information about the version of the policy associated with the resource. */
export type PolicyVersionIdentifier = {
  policyName?: string;
  policyVersionId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const policyVersionIdentifierProperties: s.Shape<PolicyVersionIdentifier> = {
  policyName: s.optional(s.string()),
  policyVersionId: s.optional(s.string()),
};

export const policyVersionIdentifierInternalSchema: Schema<PolicyVersionIdentifier> =
  s.object<PolicyVersionIdentifier>(policyVersionIdentifierProperties, { additionalProperties: s.json() });

export const policyVersionIdentifierSchema: Schema<PolicyVersionIdentifier> = s.lazySchema(() =>
  s.object<PolicyVersionIdentifier>(
    {
      ...policyVersionIdentifierProperties,
      policyName: s.optional(s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[\\w+=,.@-]+"))),
      policyVersionId: s.optional(s.string().check(s.pattern("[0-9]+"))),
    },
    { additionalProperties: s.json() },
  ),
);
