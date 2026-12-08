import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current state of the audit mitigation actions task. */
export const AuditMitigationActionsTaskStatusAuditMitigationActionsTaskMetadata = {
  InProgress: "IN_PROGRESS",
  Completed: "COMPLETED",
  Failed: "FAILED",
  Canceled: "CANCELED",
} as const;
export type AuditMitigationActionsTaskStatusAuditMitigationActionsTaskMetadata =
  | (typeof AuditMitigationActionsTaskStatusAuditMitigationActionsTaskMetadata)[keyof typeof AuditMitigationActionsTaskStatusAuditMitigationActionsTaskMetadata]
  | (string & {});

export const auditMitigationActionsTaskStatusAuditMitigationActionsTaskMetadataSchema: EnumSchema<AuditMitigationActionsTaskStatusAuditMitigationActionsTaskMetadata> =
  s.enumOf<AuditMitigationActionsTaskStatusAuditMitigationActionsTaskMetadata>(
    AuditMitigationActionsTaskStatusAuditMitigationActionsTaskMetadata,
  );
