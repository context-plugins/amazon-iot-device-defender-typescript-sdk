import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the job execution. */
export const JobExecutionStatusJobExecutionSummary = {
  Queued: "QUEUED",
  InProgress: "IN_PROGRESS",
  Succeeded: "SUCCEEDED",
  Failed: "FAILED",
  TimedOut: "TIMED_OUT",
  Rejected: "REJECTED",
  Removed: "REMOVED",
  Canceled: "CANCELED",
} as const;
export type JobExecutionStatusJobExecutionSummary =
  | (typeof JobExecutionStatusJobExecutionSummary)[keyof typeof JobExecutionStatusJobExecutionSummary]
  | (string & {});

export const jobExecutionStatusJobExecutionSummarySchema: EnumSchema<JobExecutionStatusJobExecutionSummary> =
  s.enumOf<JobExecutionStatusJobExecutionSummary>(JobExecutionStatusJobExecutionSummary);
