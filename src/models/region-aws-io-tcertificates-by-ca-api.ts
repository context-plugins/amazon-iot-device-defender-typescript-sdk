import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const RegionAwsIoTCertificatesByCaApi = {
  CnNorth1: "cn-north-1",
  CnNorthwest1: "cn-northwest-1",
} as const;
export type RegionAwsIoTCertificatesByCaApi =
  | (typeof RegionAwsIoTCertificatesByCaApi)[keyof typeof RegionAwsIoTCertificatesByCaApi]
  | (string & {});

export const regionAwsIoTCertificatesByCaApiSchema: EnumSchema<RegionAwsIoTCertificatesByCaApi> =
  s.enumOf<RegionAwsIoTCertificatesByCaApi>(RegionAwsIoTCertificatesByCaApi);
