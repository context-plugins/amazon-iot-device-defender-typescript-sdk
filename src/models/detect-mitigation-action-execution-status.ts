import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const DetectMitigationActionExecutionStatus = {
  InProgress: "IN_PROGRESS",
  Successful: "SUCCESSFUL",
  Failed: "FAILED",
  Skipped: "SKIPPED",
} as const;
export type DetectMitigationActionExecutionStatus =
  | (typeof DetectMitigationActionExecutionStatus)[keyof typeof DetectMitigationActionExecutionStatus]
  | (string & {});

export const detectMitigationActionExecutionStatusSchema: EnumSchema<DetectMitigationActionExecutionStatus> =
  s.enumOf<DetectMitigationActionExecutionStatus>(DetectMitigationActionExecutionStatus);
