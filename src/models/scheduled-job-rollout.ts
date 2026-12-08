import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Displays the next seven maintenance window occurrences and their start times. */
export type ScheduledJobRollout = {
  startTime?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const scheduledJobRolloutProperties: s.Shape<ScheduledJobRollout> = {
  startTime: s.optional(s.string()),
};

export const scheduledJobRolloutInternalSchema: Schema<ScheduledJobRollout> = s.object<ScheduledJobRollout>(
  scheduledJobRolloutProperties,
  { additionalProperties: s.json() },
);

export const scheduledJobRolloutSchema: Schema<ScheduledJobRollout> = s.lazySchema(() =>
  s.object<ScheduledJobRollout>(
    {
      ...scheduledJobRolloutProperties,
      startTime: s.optional(s.string().check(s.minLength(1), s.maxLength(64))),
    },
    { additionalProperties: s.json() },
  ),
);
