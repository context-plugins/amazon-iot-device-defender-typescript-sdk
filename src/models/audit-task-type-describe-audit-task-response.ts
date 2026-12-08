import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of audit: "ON_DEMAND_AUDIT_TASK" or "SCHEDULED_AUDIT_TASK". */
export const AuditTaskTypeDescribeAuditTaskResponse = {
  OnDemandAuditTask: "ON_DEMAND_AUDIT_TASK",
  ScheduledAuditTask: "SCHEDULED_AUDIT_TASK",
} as const;
export type AuditTaskTypeDescribeAuditTaskResponse =
  | (typeof AuditTaskTypeDescribeAuditTaskResponse)[keyof typeof AuditTaskTypeDescribeAuditTaskResponse]
  | (string & {});

export const auditTaskTypeDescribeAuditTaskResponseSchema: EnumSchema<AuditTaskTypeDescribeAuditTaskResponse> =
  s.enumOf<AuditTaskTypeDescribeAuditTaskResponse>(AuditTaskTypeDescribeAuditTaskResponse);
