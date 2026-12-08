import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of a mitigation action. */
export const DetectMitigationActionExecutionStatusDetectMitigationActionExecution = {
  InProgress: "IN_PROGRESS",
  Successful: "SUCCESSFUL",
  Failed: "FAILED",
  Skipped: "SKIPPED",
} as const;
export type DetectMitigationActionExecutionStatusDetectMitigationActionExecution =
  | (typeof DetectMitigationActionExecutionStatusDetectMitigationActionExecution)[keyof typeof DetectMitigationActionExecutionStatusDetectMitigationActionExecution]
  | (string & {});

export const detectMitigationActionExecutionStatusDetectMitigationActionExecutionSchema: EnumSchema<DetectMitigationActionExecutionStatusDetectMitigationActionExecution> =
  s.enumOf<DetectMitigationActionExecutionStatusDetectMitigationActionExecution>(
    DetectMitigationActionExecutionStatusDetectMitigationActionExecution,
  );
