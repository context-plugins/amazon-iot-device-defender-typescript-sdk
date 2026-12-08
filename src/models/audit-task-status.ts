import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AuditTaskStatus = {
  InProgress: "IN_PROGRESS",
  Completed: "COMPLETED",
  Failed: "FAILED",
  Canceled: "CANCELED",
} as const;
export type AuditTaskStatus = (typeof AuditTaskStatus)[keyof typeof AuditTaskStatus] | (string & {});

export const auditTaskStatusSchema: EnumSchema<AuditTaskStatus> = s.enumOf<AuditTaskStatus>(AuditTaskStatus);
