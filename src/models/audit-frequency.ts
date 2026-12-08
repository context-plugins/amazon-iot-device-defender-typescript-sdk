import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AuditFrequency = {
  Daily: "DAILY",
  Weekly: "WEEKLY",
  Biweekly: "BIWEEKLY",
  Monthly: "MONTHLY",
} as const;
export type AuditFrequency = (typeof AuditFrequency)[keyof typeof AuditFrequency] | (string & {});

export const auditFrequencySchema: EnumSchema<AuditFrequency> = s.enumOf<AuditFrequency>(AuditFrequency);
