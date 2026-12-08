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

export type SchedulingConfigJob = {
  startTime?: string;
  endTime?: string;
  endBehavior?: JobEndBehaviorSchedulingConfig;
  maintenanceWindows?: MaintenanceWindow[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const schedulingConfigJobProperties: s.Shape<SchedulingConfigJob> = {
  startTime: s.optional(s.string()),
  endTime: s.optional(s.string()),
  endBehavior: s.optional(s.lazy(() => jobEndBehaviorSchedulingConfigSchema)),
  maintenanceWindows: s.optional(s.array(s.lazy(() => maintenanceWindowInternalSchema))),
};

export const schedulingConfigJobInternalSchema: Schema<SchedulingConfigJob> = s.object<SchedulingConfigJob>(
  schedulingConfigJobProperties,
  { additionalProperties: s.json() },
);

export const schedulingConfigJobSchema: Schema<SchedulingConfigJob> = s.lazySchema(() =>
  s.object<SchedulingConfigJob>(
    {
      ...schedulingConfigJobProperties,
      startTime: s.optional(s.string().check(s.minLength(1), s.maxLength(64))),
      endTime: s.optional(s.string().check(s.minLength(1), s.maxLength(64))),
      maintenanceWindows: s.optional(s.array(s.lazy(() => maintenanceWindowSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
