import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  auditFrequencyScheduledAuditMetadataSchema,
  type AuditFrequencyScheduledAuditMetadata,
} from "./audit-frequency-scheduled-audit-metadata.js";
import {
  dayOfWeekScheduledAuditMetadataSchema,
  type DayOfWeekScheduledAuditMetadata,
} from "./day-of-week-scheduled-audit-metadata.js";

/** Information about the scheduled audit. */
export type ScheduledAuditMetadata = {
  scheduledAuditName?: string;
  scheduledAuditArn?: string;
  frequency?: AuditFrequencyScheduledAuditMetadata;
  dayOfMonth?: string;
  dayOfWeek?: DayOfWeekScheduledAuditMetadata;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const scheduledAuditMetadataProperties: s.Shape<ScheduledAuditMetadata> = {
  scheduledAuditName: s.optional(s.string()),
  scheduledAuditArn: s.optional(s.string()),
  frequency: s.optional(s.lazy(() => auditFrequencyScheduledAuditMetadataSchema)),
  dayOfMonth: s.optional(s.string()),
  dayOfWeek: s.optional(s.lazy(() => dayOfWeekScheduledAuditMetadataSchema)),
};

export const scheduledAuditMetadataInternalSchema: Schema<ScheduledAuditMetadata> =
  s.object<ScheduledAuditMetadata>(scheduledAuditMetadataProperties, { additionalProperties: s.json() });

export const scheduledAuditMetadataSchema: Schema<ScheduledAuditMetadata> = s.lazySchema(() =>
  s.object<ScheduledAuditMetadata>(
    {
      ...scheduledAuditMetadataProperties,
      scheduledAuditName: s.optional(
        s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9_-]+")),
      ),
      dayOfMonth: s.optional(s.string().check(s.pattern("^([1-9]|[12][0-9]|3[01])$|^LAST$"))),
    },
    { additionalProperties: s.json() },
  ),
);
