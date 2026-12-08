import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AuditCheckRunStatus = {
  InProgress: "IN_PROGRESS",
  WaitingForDataCollection: "WAITING_FOR_DATA_COLLECTION",
  Canceled: "CANCELED",
  CompletedCompliant: "COMPLETED_COMPLIANT",
  CompletedNonCompliant: "COMPLETED_NON_COMPLIANT",
  Failed: "FAILED",
} as const;
export type AuditCheckRunStatus =
  | (typeof AuditCheckRunStatus)[keyof typeof AuditCheckRunStatus]
  | (string & {});

export const auditCheckRunStatusSchema: EnumSchema<AuditCheckRunStatus> =
  s.enumOf<AuditCheckRunStatus>(AuditCheckRunStatus);
