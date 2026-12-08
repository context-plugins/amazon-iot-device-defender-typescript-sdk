import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the task being executed. */
export const AuditMitigationActionsExecutionStatusAuditMitigationActionExecutionMetadata = {
  InProgress: "IN_PROGRESS",
  Completed: "COMPLETED",
  Failed: "FAILED",
  Canceled: "CANCELED",
  Skipped: "SKIPPED",
  Pending: "PENDING",
} as const;
export type AuditMitigationActionsExecutionStatusAuditMitigationActionExecutionMetadata =
  | (typeof AuditMitigationActionsExecutionStatusAuditMitigationActionExecutionMetadata)[keyof typeof AuditMitigationActionsExecutionStatusAuditMitigationActionExecutionMetadata]
  | (string & {});

export const auditMitigationActionsExecutionStatusAuditMitigationActionExecutionMetadataSchema: EnumSchema<AuditMitigationActionsExecutionStatusAuditMitigationActionExecutionMetadata> =
  s.enumOf<AuditMitigationActionsExecutionStatusAuditMitigationActionExecutionMetadata>(
    AuditMitigationActionsExecutionStatusAuditMitigationActionExecutionMetadata,
  );
