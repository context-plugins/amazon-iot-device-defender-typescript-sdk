import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const RegionAwsIoTThingGroupsApi = {
  CnNorth1: "cn-north-1",
  CnNorthwest1: "cn-northwest-1",
} as const;
export type RegionAwsIoTThingGroupsApi =
  | (typeof RegionAwsIoTThingGroupsApi)[keyof typeof RegionAwsIoTThingGroupsApi]
  | (string & {});

export const regionAwsIoTThingGroupsApiSchema: EnumSchema<RegionAwsIoTThingGroupsApi> =
  s.enumOf<RegionAwsIoTThingGroupsApi>(RegionAwsIoTThingGroupsApi);
