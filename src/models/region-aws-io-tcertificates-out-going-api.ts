import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const RegionAwsIoTCertificatesOutGoingApi = {
  CnNorth1: "cn-north-1",
  CnNorthwest1: "cn-northwest-1",
} as const;
export type RegionAwsIoTCertificatesOutGoingApi =
  | (typeof RegionAwsIoTCertificatesOutGoingApi)[keyof typeof RegionAwsIoTCertificatesOutGoingApi]
  | (string & {});

export const regionAwsIoTCertificatesOutGoingApiSchema: EnumSchema<RegionAwsIoTCertificatesOutGoingApi> =
  s.enumOf<RegionAwsIoTCertificatesOutGoingApi>(RegionAwsIoTCertificatesOutGoingApi);
