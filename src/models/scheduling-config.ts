import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  jobEndBehaviorSchedulingConfigSchema,
  type JobEndBehaviorSchedulingConfig,
} from "./job-end-behavior-scheduling-config.js";
import {
  maintenanceWindowInternalSchema,
  maintenanceWindowSchema,
  type MaintenanceWindow,
} from "./maintenance-window.js";

/**
 * Specifies the date and time that a job will begin the rollout of the job document to all devices
 * in the target group. Additionally, you can specify the end behavior for each job execution when
 * it reaches the scheduled end time.
 */
export type SchedulingConfig = {
  startTime?: string;
  endTime?: string;
  endBehavior?: JobEndBehaviorSchedulingConfig;
  maintenanceWindows?: MaintenanceWindow[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const schedulingConfigProperties: s.Shape<SchedulingConfig> = {
  startTime: s.optional(s.string()),
  endTime: s.optional(s.string()),
  endBehavior: s.optional(s.lazy(() => jobEndBehaviorSchedulingConfigSchema)),
  maintenanceWindows: s.optional(s.array(s.lazy(() => maintenanceWindowInternalSchema))),
};

export const schedulingConfigInternalSchema: Schema<SchedulingConfig> = s.object<SchedulingConfig>(
  schedulingConfigProperties,
  { additionalProperties: s.json() },
);

export const schedulingConfigSchema: Schema<SchedulingConfig> = s.lazySchema(() =>
  s.object<SchedulingConfig>(
    {
      ...schedulingConfigProperties,
      startTime: s.optional(s.string().check(s.minLength(1), s.maxLength(64))),
      endTime: s.optional(s.string().check(s.minLength(1), s.maxLength(64))),
      maintenanceWindows: s.optional(s.array(s.lazy(() => maintenanceWindowSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
