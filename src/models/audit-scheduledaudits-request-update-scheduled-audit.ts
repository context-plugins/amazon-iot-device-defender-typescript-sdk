import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dayOfWeekAuditScheduledauditsRequestUpdateScheduledAuditSchema,
  type DayOfWeekAuditScheduledauditsRequestUpdateScheduledAudit,
} from "./day-of-week-audit-scheduledaudits-request-update-scheduled-audit.js";
import {
  frequencyAuditScheduledauditsRequestSchema,
  type FrequencyAuditScheduledauditsRequest,
} from "./frequency-audit-scheduledaudits-request.js";

export type AuditScheduledauditsRequestUpdateScheduledAudit = {
  /**
   * How often the scheduled audit takes place, either <code>DAILY</code>, <code>WEEKLY</code>,
   * <code>BIWEEKLY</code>, or <code>MONTHLY</code>. The start time of each audit is determined by
   * the system.
   */
  frequency?: FrequencyAuditScheduledauditsRequest;
  /**
   * The day of the month on which the scheduled audit takes place. This can be <code>1</code>
   * through <code>31</code> or <code>LAST</code>. This field is required if the
   * <code>frequency</code> parameter is set to <code>MONTHLY</code>. If days 29-31 are specified,
   * and the month does not have that many days, the audit takes place on the "LAST" day of the
   * month.
   */
  dayOfMonth?: string;
  /**
   * The day of the week on which the scheduled audit takes place. This can be one of
   * <code>SUN</code>, <code>MON</code>, <code>TUE</code>, <code>WED</code>, <code>THU</code>,
   * <code>FRI</code>, or <code>SAT</code>. This field is required if the "frequency" parameter is
   * set to <code>WEEKLY</code> or <code>BIWEEKLY</code>.
   */
  dayOfWeek?: DayOfWeekAuditScheduledauditsRequestUpdateScheduledAudit;
  /**
   * Which checks are performed during the scheduled audit. Checks must be enabled for your account.
   * (Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including
   * those that are enabled or use <code>UpdateAccountAuditConfiguration</code> to select which
   * checks are enabled.)
   */
  targetCheckNames?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const auditScheduledauditsRequestUpdateScheduledAuditProperties: s.Shape<AuditScheduledauditsRequestUpdateScheduledAudit> =
  {
    frequency: s.optional(s.lazy(() => frequencyAuditScheduledauditsRequestSchema)),
    dayOfMonth: s.optional(s.string()),
    dayOfWeek: s.optional(s.lazy(() => dayOfWeekAuditScheduledauditsRequestUpdateScheduledAuditSchema)),
    targetCheckNames: s.optional(s.array(s.string())),
  };

export const auditScheduledauditsRequestUpdateScheduledAuditInternalSchema: Schema<AuditScheduledauditsRequestUpdateScheduledAudit> =
  s.object<AuditScheduledauditsRequestUpdateScheduledAudit>(
    auditScheduledauditsRequestUpdateScheduledAuditProperties,
    { additionalProperties: s.json() },
  );

export const auditScheduledauditsRequestUpdateScheduledAuditSchema: Schema<AuditScheduledauditsRequestUpdateScheduledAudit> =
  s.lazySchema(() =>
    s.object<AuditScheduledauditsRequestUpdateScheduledAudit>(
      {
        ...auditScheduledauditsRequestUpdateScheduledAuditProperties,
        dayOfMonth: s.optional(s.string().check(s.pattern("^([1-9]|[12][0-9]|3[01])$|^LAST$"))),
      },
      { additionalProperties: s.json() },
    ),
  );
