import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const RegionAwsIoTDynamicThingGroupsApi = {
  CnNorth1: "cn-north-1",
  CnNorthwest1: "cn-northwest-1",
} as const;
export type RegionAwsIoTDynamicThingGroupsApi =
  | (typeof RegionAwsIoTDynamicThingGroupsApi)[keyof typeof RegionAwsIoTDynamicThingGroupsApi]
  | (string & {});

export const regionAwsIoTDynamicThingGroupsApiSchema: EnumSchema<RegionAwsIoTDynamicThingGroupsApi> =
  s.enumOf<RegionAwsIoTDynamicThingGroupsApi>(RegionAwsIoTDynamicThingGroupsApi);
