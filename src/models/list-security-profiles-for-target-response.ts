import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  securityProfileTargetMappingInternalSchema,
  securityProfileTargetMappingSchema,
  type SecurityProfileTargetMapping,
} from "./security-profile-target-mapping.js";

export type ListSecurityProfilesForTargetResponse = {
  securityProfileTargetMappings?: SecurityProfileTargetMapping[];
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listSecurityProfilesForTargetResponseProperties: s.Shape<ListSecurityProfilesForTargetResponse> = {
  securityProfileTargetMappings: s.optional(
    s.array(s.lazy(() => securityProfileTargetMappingInternalSchema)),
  ),
  nextToken: s.optional(s.string()),
};

export const listSecurityProfilesForTargetResponseInternalSchema: Schema<ListSecurityProfilesForTargetResponse> =
  s.object<ListSecurityProfilesForTargetResponse>(listSecurityProfilesForTargetResponseProperties, {
    additionalProperties: s.json(),
  });

export const listSecurityProfilesForTargetResponseSchema: Schema<ListSecurityProfilesForTargetResponse> =
  s.lazySchema(() =>
    s.object<ListSecurityProfilesForTargetResponse>(
      {
        ...listSecurityProfilesForTargetResponseProperties,
        securityProfileTargetMappings: s.optional(s.array(s.lazy(() => securityProfileTargetMappingSchema))),
      },
      { additionalProperties: s.json() },
    ),
  );
