import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const RegionAwsIoTAuthorizersApi = {
  CnNorth1: "cn-north-1",
  CnNorthwest1: "cn-northwest-1",
} as const;
export type RegionAwsIoTAuthorizersApi =
  | (typeof RegionAwsIoTAuthorizersApi)[keyof typeof RegionAwsIoTAuthorizersApi]
  | (string & {});

export const regionAwsIoTAuthorizersApiSchema: EnumSchema<RegionAwsIoTAuthorizersApi> =
  s.enumOf<RegionAwsIoTAuthorizersApi>(RegionAwsIoTAuthorizersApi);
