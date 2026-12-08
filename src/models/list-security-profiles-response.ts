import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  securityProfileIdentifierInternalSchema,
  securityProfileIdentifierSchema,
  type SecurityProfileIdentifier,
} from "./security-profile-identifier.js";

export type ListSecurityProfilesResponse = {
  securityProfileIdentifiers?: SecurityProfileIdentifier[];
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listSecurityProfilesResponseProperties: s.Shape<ListSecurityProfilesResponse> = {
  securityProfileIdentifiers: s.optional(s.array(s.lazy(() => securityProfileIdentifierInternalSchema))),
  nextToken: s.optional(s.string()),
};

export const listSecurityProfilesResponseInternalSchema: Schema<ListSecurityProfilesResponse> =
  s.object<ListSecurityProfilesResponse>(listSecurityProfilesResponseProperties, {
    additionalProperties: s.json(),
  });

export const listSecurityProfilesResponseSchema: Schema<ListSecurityProfilesResponse> = s.lazySchema(() =>
  s.object<ListSecurityProfilesResponse>(
    {
      ...listSecurityProfilesResponseProperties,
      securityProfileIdentifiers: s.optional(s.array(s.lazy(() => securityProfileIdentifierSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
