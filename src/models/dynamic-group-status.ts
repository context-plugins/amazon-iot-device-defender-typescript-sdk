import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const DynamicGroupStatus = {
  Active: "ACTIVE",
  Building: "BUILDING",
  Rebuilding: "REBUILDING",
} as const;
export type DynamicGroupStatus = (typeof DynamicGroupStatus)[keyof typeof DynamicGroupStatus] | (string & {});

export const dynamicGroupStatusSchema: EnumSchema<DynamicGroupStatus> =
  s.enumOf<DynamicGroupStatus>(DynamicGroupStatus);
