import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const RetryableFailureType = {
  Failed: "FAILED",
  TimedOut: "TIMED_OUT",
  All: "ALL",
} as const;
export type RetryableFailureType =
  | (typeof RetryableFailureType)[keyof typeof RetryableFailureType]
  | (string & {});

export const retryableFailureTypeSchema: EnumSchema<RetryableFailureType> =
  s.enumOf<RetryableFailureType>(RetryableFailureType);
