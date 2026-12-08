import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const RegionAwsIoTBillingGroupsApi = {
  CnNorth1: "cn-north-1",
  CnNorthwest1: "cn-northwest-1",
} as const;
export type RegionAwsIoTBillingGroupsApi =
  | (typeof RegionAwsIoTBillingGroupsApi)[keyof typeof RegionAwsIoTBillingGroupsApi]
  | (string & {});

export const regionAwsIoTBillingGroupsApiSchema: EnumSchema<RegionAwsIoTBillingGroupsApi> =
  s.enumOf<RegionAwsIoTBillingGroupsApi>(RegionAwsIoTBillingGroupsApi);
