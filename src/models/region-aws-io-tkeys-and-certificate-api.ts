import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const RegionAwsIoTKeysAndCertificateApi = {
  CnNorth1: "cn-north-1",
  CnNorthwest1: "cn-northwest-1",
} as const;
export type RegionAwsIoTKeysAndCertificateApi =
  | (typeof RegionAwsIoTKeysAndCertificateApi)[keyof typeof RegionAwsIoTKeysAndCertificateApi]
  | (string & {});

export const regionAwsIoTKeysAndCertificateApiSchema: EnumSchema<RegionAwsIoTKeysAndCertificateApi> =
  s.enumOf<RegionAwsIoTKeysAndCertificateApi>(RegionAwsIoTKeysAndCertificateApi);
