import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateSecurityProfileResponse = {
  securityProfileName?: string;
  securityProfileArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const createSecurityProfileResponseProperties: s.Shape<CreateSecurityProfileResponse> = {
  securityProfileName: s.optional(s.string()),
  securityProfileArn: s.optional(s.string()),
};

export const createSecurityProfileResponseInternalSchema: Schema<CreateSecurityProfileResponse> =
  s.object<CreateSecurityProfileResponse>(createSecurityProfileResponseProperties, {
    additionalProperties: s.json(),
  });

export const createSecurityProfileResponseSchema: Schema<CreateSecurityProfileResponse> = s.lazySchema(() =>
  s.object<CreateSecurityProfileResponse>(
    {
      ...createSecurityProfileResponseProperties,
      securityProfileName: s.optional(
        s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+")),
      ),
    },
    { additionalProperties: s.json() },
  ),
);
