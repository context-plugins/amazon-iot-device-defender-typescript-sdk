import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * How often the scheduled audit takes place, either <code>DAILY</code>, <code>WEEKLY</code>,
 * <code>BIWEEKLY</code>, or <code>MONTHLY</code>. The start time of each audit is determined by the
 * system.
 */
export const FrequencyAuditScheduledauditsRequest = {
  Daily: "DAILY",
  Weekly: "WEEKLY",
  Biweekly: "BIWEEKLY",
  Monthly: "MONTHLY",
} as const;
export type FrequencyAuditScheduledauditsRequest =
  | (typeof FrequencyAuditScheduledauditsRequest)[keyof typeof FrequencyAuditScheduledauditsRequest]
  | (string & {});

export const frequencyAuditScheduledauditsRequestSchema: EnumSchema<FrequencyAuditScheduledauditsRequest> =
  s.enumOf<FrequencyAuditScheduledauditsRequest>(FrequencyAuditScheduledauditsRequest);
