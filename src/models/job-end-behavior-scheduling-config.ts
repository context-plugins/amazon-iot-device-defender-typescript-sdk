import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies the end behavior for all job executions after a job reaches the selected
 * <code>endTime</code>. If <code>endTime</code> is not selected when creating the job, then
 * <code>endBehavior</code> does not apply.
 */
export const JobEndBehaviorSchedulingConfig = {
  StopRollout: "STOP_ROLLOUT",
  Cancel: "CANCEL",
  ForceCancel: "FORCE_CANCEL",
} as const;
export type JobEndBehaviorSchedulingConfig =
  | (typeof JobEndBehaviorSchedulingConfig)[keyof typeof JobEndBehaviorSchedulingConfig]
  | (string & {});

export const jobEndBehaviorSchedulingConfigSchema: EnumSchema<JobEndBehaviorSchedulingConfig> =
  s.enumOf<JobEndBehaviorSchedulingConfig>(JobEndBehaviorSchedulingConfig);
