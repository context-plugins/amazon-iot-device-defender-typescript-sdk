import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dayOfWeekAuditScheduledauditsRequestSchema,
  type DayOfWeekAuditScheduledauditsRequest,
} from "./day-of-week-audit-scheduledaudits-request.js";
import { frequencySchema, type Frequency } from "./frequency.js";
import { tagInternalSchema, tagSchema, type Tag } from "./tag.js";

export type AuditScheduledauditsRequest = {
  /**
   * How often the scheduled audit takes place, either <code>DAILY</code>, <code>WEEKLY</code>,
   * <code>BIWEEKLY</code> or <code>MONTHLY</code>. The start time of each audit is determined by
   * the system.
   */
  frequency: Frequency;
  /**
   * The day of the month on which the scheduled audit takes place. This can be "1" through "31" or
   * "LAST". This field is required if the "frequency" parameter is set to <code>MONTHLY</code>. If
   * days 29 to 31 are specified, and the month doesn't have that many days, the audit takes place
   * on the <code>LAST</code> day of the month.
   */
  dayOfMonth?: string;
  /**
   * The day of the week on which the scheduled audit takes place, either <code>SUN</code>,
   * <code>MON</code>, <code>TUE</code>, <code>WED</code>, <code>THU</code>, <code>FRI</code>, or
   * <code>SAT</code>. This field is required if the <code>frequency</code> parameter is set to
   * <code>WEEKLY</code> or <code>BIWEEKLY</code>.
   */
  dayOfWeek?: DayOfWeekAuditScheduledauditsRequest;
  /**
   * Which checks are performed during the scheduled audit. Checks must be enabled for your account.
   * (Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including
   * those that are enabled or use <code>UpdateAccountAuditConfiguration</code> to select which
   * checks are enabled.)
   */
  targetCheckNames: string[];
  /** Metadata that can be used to manage the scheduled audit. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const auditScheduledauditsRequestProperties: s.Shape<AuditScheduledauditsRequest> = {
  frequency: frequencySchema,
  dayOfMonth: s.optional(s.string()),
  dayOfWeek: s.optional(s.lazy(() => dayOfWeekAuditScheduledauditsRequestSchema)),
  targetCheckNames: s.array(s.string()),
  tags: s.optional(s.array(s.lazy(() => tagInternalSchema))),
};

export const auditScheduledauditsRequestInternalSchema: Schema<AuditScheduledauditsRequest> =
  s.object<AuditScheduledauditsRequest>(auditScheduledauditsRequestProperties, {
    additionalProperties: s.json(),
  });

export const auditScheduledauditsRequestSchema: Schema<AuditScheduledauditsRequest> = s.lazySchema(() =>
  s.object<AuditScheduledauditsRequest>(
    {
      ...auditScheduledauditsRequestProperties,
      dayOfMonth: s.optional(s.string().check(s.pattern("^([1-9]|[12][0-9]|3[01])$|^LAST$"))),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
