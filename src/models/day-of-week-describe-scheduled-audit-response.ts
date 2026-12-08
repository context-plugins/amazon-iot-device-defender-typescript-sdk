import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The day of the week on which the scheduled audit takes place, either one of <code>SUN</code>,
 * <code>MON</code>, <code>TUE</code>, <code>WED</code>, <code>THU</code>, <code>FRI</code>, or
 * <code>SAT</code>.
 */
export const DayOfWeekDescribeScheduledAuditResponse = {
  Sun: "SUN",
  Mon: "MON",
  Tue: "TUE",
  Wed: "WED",
  Thu: "THU",
  Fri: "FRI",
  Sat: "SAT",
} as const;
export type DayOfWeekDescribeScheduledAuditResponse =
  | (typeof DayOfWeekDescribeScheduledAuditResponse)[keyof typeof DayOfWeekDescribeScheduledAuditResponse]
  | (string & {});

export const dayOfWeekDescribeScheduledAuditResponseSchema: EnumSchema<DayOfWeekDescribeScheduledAuditResponse> =
  s.enumOf<DayOfWeekDescribeScheduledAuditResponse>(DayOfWeekDescribeScheduledAuditResponse);
