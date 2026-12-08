import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AuditFindingSeverity = {
  Critical: "CRITICAL",
  High: "HIGH",
  Medium: "MEDIUM",
  Low: "LOW",
} as const;
export type AuditFindingSeverity =
  | (typeof AuditFindingSeverity)[keyof typeof AuditFindingSeverity]
  | (string & {});

export const auditFindingSeveritySchema: EnumSchema<AuditFindingSeverity> =
  s.enumOf<AuditFindingSeverity>(AuditFindingSeverity);
