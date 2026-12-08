import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Which audit checks are enabled and disabled for this account. */
export type AuditCheckConfiguration = {
  enabled?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const auditCheckConfigurationSchema: Schema<AuditCheckConfiguration> =
  s.object<AuditCheckConfiguration>(
    {
      enabled: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
