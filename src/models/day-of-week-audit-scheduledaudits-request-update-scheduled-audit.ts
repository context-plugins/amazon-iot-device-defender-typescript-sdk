import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The day of the week on which the scheduled audit takes place. This can be one of
 * <code>SUN</code>, <code>MON</code>, <code>TUE</code>, <code>WED</code>, <code>THU</code>,
 * <code>FRI</code>, or <code>SAT</code>. This field is required if the "frequency" parameter is set
 * to <code>WEEKLY</code> or <code>BIWEEKLY</code>.
 */
export const DayOfWeekAuditScheduledauditsRequestUpdateScheduledAudit = {
  Sun: "SUN",
  Mon: "MON",
  Tue: "TUE",
  Wed: "WED",
  Thu: "THU",
  Fri: "FRI",
  Sat: "SAT",
} as const;
export type DayOfWeekAuditScheduledauditsRequestUpdateScheduledAudit =
  | (typeof DayOfWeekAuditScheduledauditsRequestUpdateScheduledAudit)[keyof typeof DayOfWeekAuditScheduledauditsRequestUpdateScheduledAudit]
  | (string & {});

export const dayOfWeekAuditScheduledauditsRequestUpdateScheduledAuditSchema: EnumSchema<DayOfWeekAuditScheduledauditsRequestUpdateScheduledAudit> =
  s.enumOf<DayOfWeekAuditScheduledauditsRequestUpdateScheduledAudit>(
    DayOfWeekAuditScheduledauditsRequestUpdateScheduledAudit,
  );
