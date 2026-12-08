import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const JobEndBehavior = {
  StopRollout: "STOP_ROLLOUT",
  Cancel: "CANCEL",
  ForceCancel: "FORCE_CANCEL",
} as const;
export type JobEndBehavior = (typeof JobEndBehavior)[keyof typeof JobEndBehavior] | (string & {});

export const jobEndBehaviorSchema: EnumSchema<JobEndBehavior> = s.enumOf<JobEndBehavior>(JobEndBehavior);
