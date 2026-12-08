import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the task. */
export const AuditMitigationActionsTaskStatusDescribeAuditMitigationActionsTaskResponse = {
  InProgress: "IN_PROGRESS",
  Completed: "COMPLETED",
  Failed: "FAILED",
  Canceled: "CANCELED",
} as const;
export type AuditMitigationActionsTaskStatusDescribeAuditMitigationActionsTaskResponse =
  | (typeof AuditMitigationActionsTaskStatusDescribeAuditMitigationActionsTaskResponse)[keyof typeof AuditMitigationActionsTaskStatusDescribeAuditMitigationActionsTaskResponse]
  | (string & {});

export const auditMitigationActionsTaskStatusDescribeAuditMitigationActionsTaskResponseSchema: EnumSchema<AuditMitigationActionsTaskStatusDescribeAuditMitigationActionsTaskResponse> =
  s.enumOf<AuditMitigationActionsTaskStatusDescribeAuditMitigationActionsTaskResponse>(
    AuditMitigationActionsTaskStatusDescribeAuditMitigationActionsTaskResponse,
  );
