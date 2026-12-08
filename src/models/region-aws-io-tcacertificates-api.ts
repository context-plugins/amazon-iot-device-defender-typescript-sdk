import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const RegionAwsIoTCacertificatesApi = {
  CnNorth1: "cn-north-1",
  CnNorthwest1: "cn-northwest-1",
} as const;
export type RegionAwsIoTCacertificatesApi =
  | (typeof RegionAwsIoTCacertificatesApi)[keyof typeof RegionAwsIoTCacertificatesApi]
  | (string & {});

export const regionAwsIoTCacertificatesApiSchema: EnumSchema<RegionAwsIoTCacertificatesApi> =
  s.enumOf<RegionAwsIoTCacertificatesApi>(RegionAwsIoTCacertificatesApi);
