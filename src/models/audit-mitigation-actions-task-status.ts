import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AuditMitigationActionsTaskStatus = {
  InProgress: "IN_PROGRESS",
  Completed: "COMPLETED",
  Failed: "FAILED",
  Canceled: "CANCELED",
} as const;
export type AuditMitigationActionsTaskStatus =
  | (typeof AuditMitigationActionsTaskStatus)[keyof typeof AuditMitigationActionsTaskStatus]
  | (string & {});

export const auditMitigationActionsTaskStatusSchema: EnumSchema<AuditMitigationActionsTaskStatus> =
  s.enumOf<AuditMitigationActionsTaskStatus>(AuditMitigationActionsTaskStatus);
