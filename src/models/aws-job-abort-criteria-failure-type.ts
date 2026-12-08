import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AwsJobAbortCriteriaFailureType = {
  Failed: "FAILED",
  Rejected: "REJECTED",
  TimedOut: "TIMED_OUT",
  All: "ALL",
} as const;
export type AwsJobAbortCriteriaFailureType =
  | (typeof AwsJobAbortCriteriaFailureType)[keyof typeof AwsJobAbortCriteriaFailureType]
  | (string & {});

export const awsJobAbortCriteriaFailureTypeSchema: EnumSchema<AwsJobAbortCriteriaFailureType> =
  s.enumOf<AwsJobAbortCriteriaFailureType>(AwsJobAbortCriteriaFailureType);
