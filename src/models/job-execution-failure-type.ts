import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const JobExecutionFailureType = {
  Failed: "FAILED",
  Rejected: "REJECTED",
  TimedOut: "TIMED_OUT",
  All: "ALL",
} as const;
export type JobExecutionFailureType =
  | (typeof JobExecutionFailureType)[keyof typeof JobExecutionFailureType]
  | (string & {});

export const jobExecutionFailureTypeSchema: EnumSchema<JobExecutionFailureType> =
  s.enumOf<JobExecutionFailureType>(JobExecutionFailureType);
