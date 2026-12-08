import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  securityProfileIdentifierSecurityProfileTargetMappingInternalSchema,
  securityProfileIdentifierSecurityProfileTargetMappingSchema,
  type SecurityProfileIdentifierSecurityProfileTargetMapping,
} from "./security-profile-identifier-security-profile-target-mapping.js";
import {
  targetAwsIoTSecurityProfilesForTargetApiSchema,
  type TargetAwsIoTSecurityProfilesForTargetApi,
} from "./target-aws-io-tsecurity-profiles-for-target-api.js";

/** Information about a security profile and the target associated with it. */
export type SecurityProfileTargetMapping = {
  securityProfileIdentifier?: SecurityProfileIdentifierSecurityProfileTargetMapping;
  target?: TargetAwsIoTSecurityProfilesForTargetApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const securityProfileTargetMappingProperties: s.Shape<SecurityProfileTargetMapping> = {
  securityProfileIdentifier: s.optional(
    s.lazy(() => securityProfileIdentifierSecurityProfileTargetMappingInternalSchema),
  ),
  target: s.optional(s.lazy(() => targetAwsIoTSecurityProfilesForTargetApiSchema)),
};

export const securityProfileTargetMappingInternalSchema: Schema<SecurityProfileTargetMapping> =
  s.object<SecurityProfileTargetMapping>(securityProfileTargetMappingProperties, {
    additionalProperties: s.json(),
  });

export const securityProfileTargetMappingSchema: Schema<SecurityProfileTargetMapping> = s.lazySchema(() =>
  s.object<SecurityProfileTargetMapping>(
    {
      ...securityProfileTargetMappingProperties,
      securityProfileIdentifier: s.optional(
        s.lazy(() => securityProfileIdentifierSecurityProfileTargetMappingSchema),
      ),
    },
    { additionalProperties: s.json() },
  ),
);
