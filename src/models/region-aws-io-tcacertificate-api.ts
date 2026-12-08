import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const RegionAwsIoTCacertificateApi = {
  CnNorth1: "cn-north-1",
  CnNorthwest1: "cn-northwest-1",
} as const;
export type RegionAwsIoTCacertificateApi =
  | (typeof RegionAwsIoTCacertificateApi)[keyof typeof RegionAwsIoTCacertificateApi]
  | (string & {});

export const regionAwsIoTCacertificateApiSchema: EnumSchema<RegionAwsIoTCacertificateApi> =
  s.enumOf<RegionAwsIoTCacertificateApi>(RegionAwsIoTCacertificateApi);
