import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The severity of the result (finding). */
export const AuditFindingSeverityAuditFinding = {
  Critical: "CRITICAL",
  High: "HIGH",
  Medium: "MEDIUM",
  Low: "LOW",
} as const;
export type AuditFindingSeverityAuditFinding =
  | (typeof AuditFindingSeverityAuditFinding)[keyof typeof AuditFindingSeverityAuditFinding]
  | (string & {});

export const auditFindingSeverityAuditFindingSchema: EnumSchema<AuditFindingSeverityAuditFinding> =
  s.enumOf<AuditFindingSeverityAuditFinding>(AuditFindingSeverityAuditFinding);
