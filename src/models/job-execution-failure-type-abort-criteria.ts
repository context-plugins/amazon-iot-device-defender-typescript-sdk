import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of job execution failures that can initiate a job abort. */
export const JobExecutionFailureTypeAbortCriteria = {
  Failed: "FAILED",
  Rejected: "REJECTED",
  TimedOut: "TIMED_OUT",
  All: "ALL",
} as const;
export type JobExecutionFailureTypeAbortCriteria =
  | (typeof JobExecutionFailureTypeAbortCriteria)[keyof typeof JobExecutionFailureTypeAbortCriteria]
  | (string & {});

export const jobExecutionFailureTypeAbortCriteriaSchema: EnumSchema<JobExecutionFailureTypeAbortCriteria> =
  s.enumOf<JobExecutionFailureTypeAbortCriteria>(JobExecutionFailureTypeAbortCriteria);
