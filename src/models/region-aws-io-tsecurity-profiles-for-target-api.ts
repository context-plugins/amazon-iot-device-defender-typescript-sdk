import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const RegionAwsIoTSecurityProfilesForTargetApi = {
  CnNorth1: "cn-north-1",
  CnNorthwest1: "cn-northwest-1",
} as const;
export type RegionAwsIoTSecurityProfilesForTargetApi =
  | (typeof RegionAwsIoTSecurityProfilesForTargetApi)[keyof typeof RegionAwsIoTSecurityProfilesForTargetApi]
  | (string & {});

export const regionAwsIoTSecurityProfilesForTargetApiSchema: EnumSchema<RegionAwsIoTSecurityProfilesForTargetApi> =
  s.enumOf<RegionAwsIoTSecurityProfilesForTargetApi>(RegionAwsIoTSecurityProfilesForTargetApi);
