import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const RegionAwsIoTSecurityProfilesApi = {
  CnNorth1: "cn-north-1",
  CnNorthwest1: "cn-northwest-1",
} as const;
export type RegionAwsIoTSecurityProfilesApi =
  | (typeof RegionAwsIoTSecurityProfilesApi)[keyof typeof RegionAwsIoTSecurityProfilesApi]
  | (string & {});

export const regionAwsIoTSecurityProfilesApiSchema: EnumSchema<RegionAwsIoTSecurityProfilesApi> =
  s.enumOf<RegionAwsIoTSecurityProfilesApi>(RegionAwsIoTSecurityProfilesApi);
