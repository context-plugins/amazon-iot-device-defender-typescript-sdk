import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the task. */
export const DetectMitigationActionsTaskStatusVariantBdmute = {
  InProgress: "IN_PROGRESS",
  Successful: "SUCCESSFUL",
  Failed: "FAILED",
  Canceled: "CANCELED",
} as const;
export type DetectMitigationActionsTaskStatusVariantBdmute =
  | (typeof DetectMitigationActionsTaskStatusVariantBdmute)[keyof typeof DetectMitigationActionsTaskStatusVariantBdmute]
  | (string & {});

export const detectMitigationActionsTaskStatusVariantBdmuteSchema: EnumSchema<DetectMitigationActionsTaskStatusVariantBdmute> =
  s.enumOf<DetectMitigationActionsTaskStatusVariantBdmute>(DetectMitigationActionsTaskStatusVariantBdmute);
