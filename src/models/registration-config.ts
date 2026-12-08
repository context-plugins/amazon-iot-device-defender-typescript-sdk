import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** The registration configuration. */
export type RegistrationConfig = {
  templateBody?: string;
  roleArn?: string;
  templateName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const registrationConfigProperties: s.Shape<RegistrationConfig> = {
  templateBody: s.optional(s.string()),
  roleArn: s.optional(s.string()),
  templateName: s.optional(s.string()),
};

export const registrationConfigInternalSchema: Schema<RegistrationConfig> = s.object<RegistrationConfig>(
  registrationConfigProperties,
  { additionalProperties: s.json() },
);

export const registrationConfigSchema: Schema<RegistrationConfig> = s.lazySchema(() =>
  s.object<RegistrationConfig>(
    {
      ...registrationConfigProperties,
      templateBody: s.optional(s.string().check(s.minLength(0), s.maxLength(10240), s.pattern("[\\s\\S]*"))),
      roleArn: s.optional(s.string().check(s.minLength(20), s.maxLength(2048))),
      templateName: s.optional(
        s.string().check(s.minLength(1), s.maxLength(36), s.pattern("^[0-9A-Za-z_-]+$")),
      ),
    },
    { additionalProperties: s.json() },
  ),
);
