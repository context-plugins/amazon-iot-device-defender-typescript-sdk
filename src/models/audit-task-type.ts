import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AuditTaskType = {
  OnDemandAuditTask: "ON_DEMAND_AUDIT_TASK",
  ScheduledAuditTask: "SCHEDULED_AUDIT_TASK",
} as const;
export type AuditTaskType = (typeof AuditTaskType)[keyof typeof AuditTaskType] | (string & {});

export const auditTaskTypeSchema: EnumSchema<AuditTaskType> = s.enumOf<AuditTaskType>(AuditTaskType);
