import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * An optional configuration within the <code>SchedulingConfig</code> to setup a recurring
 * maintenance window with a predetermined start time and duration for the rollout of a job document
 * to all devices in a target group for a job.
 */
export type MaintenanceWindow = {
  startTime: string;
  durationInMinutes: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const maintenanceWindowProperties: s.Shape<MaintenanceWindow> = {
  startTime: s.string(),
  durationInMinutes: s.int(),
};

export const maintenanceWindowInternalSchema: Schema<MaintenanceWindow> = s.object<MaintenanceWindow>(
  maintenanceWindowProperties,
  { additionalProperties: s.json() },
);

export const maintenanceWindowSchema: Schema<MaintenanceWindow> = s.lazySchema(() =>
  s.object<MaintenanceWindow>(
    {
      ...maintenanceWindowProperties,
      startTime: s.string().check(s.minLength(1), s.maxLength(256)),
      durationInMinutes: s.int().check(s.gte(30), s.lte(1430)),
    },
    { additionalProperties: s.json() },
  ),
);
