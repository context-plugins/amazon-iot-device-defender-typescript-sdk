import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const JobStatus = {
  InProgress: "IN_PROGRESS",
  Canceled: "CANCELED",
  Completed: "COMPLETED",
  DeletionInProgress: "DELETION_IN_PROGRESS",
  Scheduled: "SCHEDULED",
} as const;
export type JobStatus = (typeof JobStatus)[keyof typeof JobStatus] | (string & {});

export const jobStatusSchema: EnumSchema<JobStatus> = s.enumOf<JobStatus>(JobStatus);
