import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the job, one of <code>IN_PROGRESS</code>, <code>CANCELED</code>,
 * <code>DELETION_IN_PROGRESS</code> or <code>COMPLETED</code>.
 */
export const JobStatusJob = {
  InProgress: "IN_PROGRESS",
  Canceled: "CANCELED",
  Completed: "COMPLETED",
  DeletionInProgress: "DELETION_IN_PROGRESS",
  Scheduled: "SCHEDULED",
} as const;
export type JobStatusJob = (typeof JobStatusJob)[keyof typeof JobStatusJob] | (string & {});

export const jobStatusJobSchema: EnumSchema<JobStatusJob> = s.enumOf<JobStatusJob>(JobStatusJob);
