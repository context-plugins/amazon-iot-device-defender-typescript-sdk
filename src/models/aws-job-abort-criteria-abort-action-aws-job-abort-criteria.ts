import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of job action to take to initiate the job abort. */
export const AwsJobAbortCriteriaAbortActionAwsJobAbortCriteria = {
  Cancel: "CANCEL",
} as const;
export type AwsJobAbortCriteriaAbortActionAwsJobAbortCriteria =
  | (typeof AwsJobAbortCriteriaAbortActionAwsJobAbortCriteria)[keyof typeof AwsJobAbortCriteriaAbortActionAwsJobAbortCriteria]
  | (string & {});

export const awsJobAbortCriteriaAbortActionAwsJobAbortCriteriaSchema: EnumSchema<AwsJobAbortCriteriaAbortActionAwsJobAbortCriteria> =
  s.enumOf<AwsJobAbortCriteriaAbortActionAwsJobAbortCriteria>(
    AwsJobAbortCriteriaAbortActionAwsJobAbortCriteria,
  );
