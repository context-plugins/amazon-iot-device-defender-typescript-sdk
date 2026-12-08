import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AbortAction = {
  Cancel: "CANCEL",
} as const;
export type AbortAction = (typeof AbortAction)[keyof typeof AbortAction] | (string & {});

export const abortActionSchema: EnumSchema<AbortAction> = s.enumOf<AbortAction>(AbortAction);
