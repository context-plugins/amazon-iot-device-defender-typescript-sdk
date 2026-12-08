import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PolicyVersionIdentifierResourceIdentifier = {
  policyName?: string;
  policyVersionId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const policyVersionIdentifierResourceIdentifierProperties: s.Shape<PolicyVersionIdentifierResourceIdentifier> =
  {
    policyName: s.optional(s.string()),
    policyVersionId: s.optional(s.string()),
  };

export const policyVersionIdentifierResourceIdentifierInternalSchema: Schema<PolicyVersionIdentifierResourceIdentifier> =
  s.object<PolicyVersionIdentifierResourceIdentifier>(policyVersionIdentifierResourceIdentifierProperties, {
    additionalProperties: s.json(),
  });

export const policyVersionIdentifierResourceIdentifierSchema: Schema<PolicyVersionIdentifierResourceIdentifier> =
  s.lazySchema(() =>
    s.object<PolicyVersionIdentifierResourceIdentifier>(
      {
        ...policyVersionIdentifierResourceIdentifierProperties,
        policyName: s.optional(s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[\\w+=,.@-]+"))),
        policyVersionId: s.optional(s.string().check(s.pattern("[0-9]+"))),
      },
      { additionalProperties: s.json() },
    ),
  );
