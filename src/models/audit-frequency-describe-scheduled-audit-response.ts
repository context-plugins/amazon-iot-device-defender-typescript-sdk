import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * How often the scheduled audit takes place, either one of <code>DAILY</code>, <code>WEEKLY</code>,
 * <code>BIWEEKLY</code>, or <code>MONTHLY</code>. The start time of each audit is determined by the
 * system.
 */
export const AuditFrequencyDescribeScheduledAuditResponse = {
  Daily: "DAILY",
  Weekly: "WEEKLY",
  Biweekly: "BIWEEKLY",
  Monthly: "MONTHLY",
} as const;
export type AuditFrequencyDescribeScheduledAuditResponse =
  | (typeof AuditFrequencyDescribeScheduledAuditResponse)[keyof typeof AuditFrequencyDescribeScheduledAuditResponse]
  | (string & {});

export const auditFrequencyDescribeScheduledAuditResponseSchema: EnumSchema<AuditFrequencyDescribeScheduledAuditResponse> =
  s.enumOf<AuditFrequencyDescribeScheduledAuditResponse>(AuditFrequencyDescribeScheduledAuditResponse);
