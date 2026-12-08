import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The dynamic thing group status. */
export const DynamicGroupStatusDescribeThingGroupResponse = {
  Active: "ACTIVE",
  Building: "BUILDING",
  Rebuilding: "REBUILDING",
} as const;
export type DynamicGroupStatusDescribeThingGroupResponse =
  | (typeof DynamicGroupStatusDescribeThingGroupResponse)[keyof typeof DynamicGroupStatusDescribeThingGroupResponse]
  | (string & {});

export const dynamicGroupStatusDescribeThingGroupResponseSchema: EnumSchema<DynamicGroupStatusDescribeThingGroupResponse> =
  s.enumOf<DynamicGroupStatusDescribeThingGroupResponse>(DynamicGroupStatusDescribeThingGroupResponse);
