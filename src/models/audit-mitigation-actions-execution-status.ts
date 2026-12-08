import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AuditMitigationActionsExecutionStatus = {
  InProgress: "IN_PROGRESS",
  Completed: "COMPLETED",
  Failed: "FAILED",
  Canceled: "CANCELED",
  Skipped: "SKIPPED",
  Pending: "PENDING",
} as const;
export type AuditMitigationActionsExecutionStatus =
  | (typeof AuditMitigationActionsExecutionStatus)[keyof typeof AuditMitigationActionsExecutionStatus]
  | (string & {});

export const auditMitigationActionsExecutionStatusSchema: EnumSchema<AuditMitigationActionsExecutionStatus> =
  s.enumOf<AuditMitigationActionsExecutionStatus>(AuditMitigationActionsExecutionStatus);
