import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const RegionAwsIoTSecurityProfileBehaviorsApi = {
  CnNorth1: "cn-north-1",
  CnNorthwest1: "cn-northwest-1",
} as const;
export type RegionAwsIoTSecurityProfileBehaviorsApi =
  | (typeof RegionAwsIoTSecurityProfileBehaviorsApi)[keyof typeof RegionAwsIoTSecurityProfileBehaviorsApi]
  | (string & {});

export const regionAwsIoTSecurityProfileBehaviorsApiSchema: EnumSchema<RegionAwsIoTSecurityProfileBehaviorsApi> =
  s.enumOf<RegionAwsIoTSecurityProfileBehaviorsApi>(RegionAwsIoTSecurityProfileBehaviorsApi);
