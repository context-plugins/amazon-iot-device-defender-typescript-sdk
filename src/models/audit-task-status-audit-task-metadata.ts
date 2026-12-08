import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of this audit. One of "IN_PROGRESS", "COMPLETED", "FAILED", or "CANCELED". */
export const AuditTaskStatusAuditTaskMetadata = {
  InProgress: "IN_PROGRESS",
  Completed: "COMPLETED",
  Failed: "FAILED",
  Canceled: "CANCELED",
} as const;
export type AuditTaskStatusAuditTaskMetadata =
  | (typeof AuditTaskStatusAuditTaskMetadata)[keyof typeof AuditTaskStatusAuditTaskMetadata]
  | (string & {});

export const auditTaskStatusAuditTaskMetadataSchema: EnumSchema<AuditTaskStatusAuditTaskMetadata> =
  s.enumOf<AuditTaskStatusAuditTaskMetadata>(AuditTaskStatusAuditTaskMetadata);
