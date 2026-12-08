import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Identifying information for a Device Defender security profile. */
export type SecurityProfileIdentifier = {
  name: string;
  arn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const securityProfileIdentifierProperties: s.Shape<SecurityProfileIdentifier> = {
  name: s.string(),
  arn: s.string(),
};

export const securityProfileIdentifierInternalSchema: Schema<SecurityProfileIdentifier> =
  s.object<SecurityProfileIdentifier>(securityProfileIdentifierProperties, {
    additionalProperties: s.json(),
  });

export const securityProfileIdentifierSchema: Schema<SecurityProfileIdentifier> = s.lazySchema(() =>
  s.object<SecurityProfileIdentifier>(
    {
      ...securityProfileIdentifierProperties,
      name: s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+")),
    },
    { additionalProperties: s.json() },
  ),
);
