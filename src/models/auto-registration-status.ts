import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AutoRegistrationStatus = {
  Enable: "ENABLE",
  Disable: "DISABLE",
} as const;
export type AutoRegistrationStatus =
  | (typeof AutoRegistrationStatus)[keyof typeof AutoRegistrationStatus]
  | (string & {});

export const autoRegistrationStatusSchema: EnumSchema<AutoRegistrationStatus> =
  s.enumOf<AutoRegistrationStatus>(AutoRegistrationStatus);
