import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  registrationConfigInternalSchema,
  registrationConfigSchema,
  type RegistrationConfig,
} from "./registration-config.js";

export type CacertificateRequest = {
  /** The registration configuration. */
  registrationConfig?: RegistrationConfig;
  /** If true, removes auto registration. */
  removeAutoRegistration?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const cacertificateRequestProperties: s.Shape<CacertificateRequest> = {
  registrationConfig: s.optional(s.lazy(() => registrationConfigInternalSchema)),
  removeAutoRegistration: s.optional(s.boolean()),
};

export const cacertificateRequestInternalSchema: Schema<CacertificateRequest> =
  s.object<CacertificateRequest>(cacertificateRequestProperties, { additionalProperties: s.json() });

export const cacertificateRequestSchema: Schema<CacertificateRequest> = s.lazySchema(() =>
  s.object<CacertificateRequest>(
    {
      ...cacertificateRequestProperties,
      registrationConfig: s.optional(s.lazy(() => registrationConfigSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
