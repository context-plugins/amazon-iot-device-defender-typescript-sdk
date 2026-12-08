import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the audit: one of "IN_PROGRESS", "COMPLETED", "FAILED", or "CANCELED". */
export const AuditTaskStatusDescribeAuditTaskResponse = {
  InProgress: "IN_PROGRESS",
  Completed: "COMPLETED",
  Failed: "FAILED",
  Canceled: "CANCELED",
} as const;
export type AuditTaskStatusDescribeAuditTaskResponse =
  | (typeof AuditTaskStatusDescribeAuditTaskResponse)[keyof typeof AuditTaskStatusDescribeAuditTaskResponse]
  | (string & {});

export const auditTaskStatusDescribeAuditTaskResponseSchema: EnumSchema<AuditTaskStatusDescribeAuditTaskResponse> =
  s.enumOf<AuditTaskStatusDescribeAuditTaskResponse>(AuditTaskStatusDescribeAuditTaskResponse);
