import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The job summary status. */
export const JobStatusJobSummary = {
  InProgress: "IN_PROGRESS",
  Canceled: "CANCELED",
  Completed: "COMPLETED",
  DeletionInProgress: "DELETION_IN_PROGRESS",
  Scheduled: "SCHEDULED",
} as const;
export type JobStatusJobSummary =
  | (typeof JobStatusJobSummary)[keyof typeof JobStatusJobSummary]
  | (string & {});

export const jobStatusJobSummarySchema: EnumSchema<JobStatusJobSummary> =
  s.enumOf<JobStatusJobSummary>(JobStatusJobSummary);
