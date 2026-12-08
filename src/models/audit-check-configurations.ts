import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { auditCheckConfigurationSchema, type AuditCheckConfiguration } from "./audit-check-configuration.js";

export type AuditCheckConfigurations = {
  enabled?: boolean;
  /** Which audit checks are enabled and disabled for this account. */
  additionalProperties?: Record<string, AuditCheckConfiguration>;
};

export const auditCheckConfigurationsSchema: Schema<AuditCheckConfigurations> =
  s.object<AuditCheckConfigurations>(
    {
      enabled: s.optional(s.boolean()),
    },
    { additionalProperties: auditCheckConfigurationSchema },
  );
