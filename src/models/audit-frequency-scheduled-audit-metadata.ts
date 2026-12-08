import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** How often the scheduled audit occurs. */
export const AuditFrequencyScheduledAuditMetadata = {
  Daily: "DAILY",
  Weekly: "WEEKLY",
  Biweekly: "BIWEEKLY",
  Monthly: "MONTHLY",
} as const;
export type AuditFrequencyScheduledAuditMetadata =
  | (typeof AuditFrequencyScheduledAuditMetadata)[keyof typeof AuditFrequencyScheduledAuditMetadata]
  | (string & {});

export const auditFrequencyScheduledAuditMetadataSchema: EnumSchema<AuditFrequencyScheduledAuditMetadata> =
  s.enumOf<AuditFrequencyScheduledAuditMetadata>(AuditFrequencyScheduledAuditMetadata);
