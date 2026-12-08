import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of job execution failures that can initiate a job retry. */
export const RetryableFailureTypeRetryCriteria = {
  Failed: "FAILED",
  TimedOut: "TIMED_OUT",
  All: "ALL",
} as const;
export type RetryableFailureTypeRetryCriteria =
  | (typeof RetryableFailureTypeRetryCriteria)[keyof typeof RetryableFailureTypeRetryCriteria]
  | (string & {});

export const retryableFailureTypeRetryCriteriaSchema: EnumSchema<RetryableFailureTypeRetryCriteria> =
  s.enumOf<RetryableFailureTypeRetryCriteria>(RetryableFailureTypeRetryCriteria);
