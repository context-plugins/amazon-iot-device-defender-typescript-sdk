import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const RegionAwsIoTRegistrationcodeApi = {
  CnNorth1: "cn-north-1",
  CnNorthwest1: "cn-northwest-1",
} as const;
export type RegionAwsIoTRegistrationcodeApi =
  | (typeof RegionAwsIoTRegistrationcodeApi)[keyof typeof RegionAwsIoTRegistrationcodeApi]
  | (string & {});

export const regionAwsIoTRegistrationcodeApiSchema: EnumSchema<RegionAwsIoTRegistrationcodeApi> =
  s.enumOf<RegionAwsIoTRegistrationcodeApi>(RegionAwsIoTRegistrationcodeApi);
