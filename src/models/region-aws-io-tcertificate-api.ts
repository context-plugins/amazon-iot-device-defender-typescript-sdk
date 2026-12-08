import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const RegionAwsIoTCertificateApi = {
  CnNorth1: "cn-north-1",
  CnNorthwest1: "cn-northwest-1",
} as const;
export type RegionAwsIoTCertificateApi =
  | (typeof RegionAwsIoTCertificateApi)[keyof typeof RegionAwsIoTCertificateApi]
  | (string & {});

export const regionAwsIoTCertificateApiSchema: EnumSchema<RegionAwsIoTCertificateApi> =
  s.enumOf<RegionAwsIoTCertificateApi>(RegionAwsIoTCertificateApi);
