import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of job action to take to initiate the job abort. */
export const AbortActionAbortCriteria = {
  Cancel: "CANCEL",
} as const;
export type AbortActionAbortCriteria =
  | (typeof AbortActionAbortCriteria)[keyof typeof AbortActionAbortCriteria]
  | (string & {});

export const abortActionAbortCriteriaSchema: EnumSchema<AbortActionAbortCriteria> =
  s.enumOf<AbortActionAbortCriteria>(AbortActionAbortCriteria);
