import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SecurityProfileIdentifierSecurityProfileTargetMapping = {
  name: string;
  arn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const securityProfileIdentifierSecurityProfileTargetMappingProperties: s.Shape<SecurityProfileIdentifierSecurityProfileTargetMapping> =
  {
    name: s.string(),
    arn: s.string(),
  };

export const securityProfileIdentifierSecurityProfileTargetMappingInternalSchema: Schema<SecurityProfileIdentifierSecurityProfileTargetMapping> =
  s.object<SecurityProfileIdentifierSecurityProfileTargetMapping>(
    securityProfileIdentifierSecurityProfileTargetMappingProperties,
    { additionalProperties: s.json() },
  );

export const securityProfileIdentifierSecurityProfileTargetMappingSchema: Schema<SecurityProfileIdentifierSecurityProfileTargetMapping> =
  s.lazySchema(() =>
    s.object<SecurityProfileIdentifierSecurityProfileTargetMapping>(
      {
        ...securityProfileIdentifierSecurityProfileTargetMappingProperties,
        name: s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+")),
      },
      { additionalProperties: s.json() },
    ),
  );
