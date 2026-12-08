import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of job execution failures that can initiate a job abort. */
export const AwsJobAbortCriteriaFailureTypeAwsJobAbortCriteria = {
  Failed: "FAILED",
  Rejected: "REJECTED",
  TimedOut: "TIMED_OUT",
  All: "ALL",
} as const;
export type AwsJobAbortCriteriaFailureTypeAwsJobAbortCriteria =
  | (typeof AwsJobAbortCriteriaFailureTypeAwsJobAbortCriteria)[keyof typeof AwsJobAbortCriteriaFailureTypeAwsJobAbortCriteria]
  | (string & {});

export const awsJobAbortCriteriaFailureTypeAwsJobAbortCriteriaSchema: EnumSchema<AwsJobAbortCriteriaFailureTypeAwsJobAbortCriteria> =
  s.enumOf<AwsJobAbortCriteriaFailureTypeAwsJobAbortCriteria>(
    AwsJobAbortCriteriaFailureTypeAwsJobAbortCriteria,
  );
