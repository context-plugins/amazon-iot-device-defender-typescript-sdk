import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AwsJobAbortCriteriaAbortAction = {
  Cancel: "CANCEL",
} as const;
export type AwsJobAbortCriteriaAbortAction =
  | (typeof AwsJobAbortCriteriaAbortAction)[keyof typeof AwsJobAbortCriteriaAbortAction]
  | (string & {});

export const awsJobAbortCriteriaAbortActionSchema: EnumSchema<AwsJobAbortCriteriaAbortAction> =
  s.enumOf<AwsJobAbortCriteriaAbortAction>(AwsJobAbortCriteriaAbortAction);
