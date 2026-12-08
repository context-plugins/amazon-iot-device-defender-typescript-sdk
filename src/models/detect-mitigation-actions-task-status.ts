import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const DetectMitigationActionsTaskStatus = {
  InProgress: "IN_PROGRESS",
  Successful: "SUCCESSFUL",
  Failed: "FAILED",
  Canceled: "CANCELED",
} as const;
export type DetectMitigationActionsTaskStatus =
  | (typeof DetectMitigationActionsTaskStatus)[keyof typeof DetectMitigationActionsTaskStatus]
  | (string & {});

export const detectMitigationActionsTaskStatusSchema: EnumSchema<DetectMitigationActionsTaskStatus> =
  s.enumOf<DetectMitigationActionsTaskStatus>(DetectMitigationActionsTaskStatus);
