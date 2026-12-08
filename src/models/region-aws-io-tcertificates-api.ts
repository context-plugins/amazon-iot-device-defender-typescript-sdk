import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const RegionAwsIoTCertificatesApi = {
  CnNorth1: "cn-north-1",
  CnNorthwest1: "cn-northwest-1",
} as const;
export type RegionAwsIoTCertificatesApi =
  | (typeof RegionAwsIoTCertificatesApi)[keyof typeof RegionAwsIoTCertificatesApi]
  | (string & {});

export const regionAwsIoTCertificatesApiSchema: EnumSchema<RegionAwsIoTCertificatesApi> =
  s.enumOf<RegionAwsIoTCertificatesApi>(RegionAwsIoTCertificatesApi);
