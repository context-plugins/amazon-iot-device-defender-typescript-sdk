import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  auditFrequencyDescribeScheduledAuditResponseSchema,
  type AuditFrequencyDescribeScheduledAuditResponse,
} from "./audit-frequency-describe-scheduled-audit-response.js";
import {
  dayOfWeekDescribeScheduledAuditResponseSchema,
  type DayOfWeekDescribeScheduledAuditResponse,
} from "./day-of-week-describe-scheduled-audit-response.js";

export type DescribeScheduledAuditResponse = {
  frequency?: AuditFrequencyDescribeScheduledAuditResponse;
  dayOfMonth?: string;
  dayOfWeek?: DayOfWeekDescribeScheduledAuditResponse;
  targetCheckNames?: string[];
  scheduledAuditName?: string;
  scheduledAuditArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const describeScheduledAuditResponseProperties: s.Shape<DescribeScheduledAuditResponse> = {
  frequency: s.optional(s.lazy(() => auditFrequencyDescribeScheduledAuditResponseSchema)),
  dayOfMonth: s.optional(s.string()),
  dayOfWeek: s.optional(s.lazy(() => dayOfWeekDescribeScheduledAuditResponseSchema)),
  targetCheckNames: s.optional(s.array(s.string())),
  scheduledAuditName: s.optional(s.string()),
  scheduledAuditArn: s.optional(s.string()),
};

export const describeScheduledAuditResponseInternalSchema: Schema<DescribeScheduledAuditResponse> =
  s.object<DescribeScheduledAuditResponse>(describeScheduledAuditResponseProperties, {
    additionalProperties: s.json(),
  });

export const describeScheduledAuditResponseSchema: Schema<DescribeScheduledAuditResponse> = s.lazySchema(() =>
  s.object<DescribeScheduledAuditResponse>(
    {
      ...describeScheduledAuditResponseProperties,
      dayOfMonth: s.optional(s.string().check(s.pattern("^([1-9]|[12][0-9]|3[01])$|^LAST$"))),
      scheduledAuditName: s.optional(
        s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9_-]+")),
      ),
    },
    { additionalProperties: s.json() },
  ),
);
