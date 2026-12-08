import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const RegionAwsIoTTransferCertificateApi = {
  CnNorth1: "cn-north-1",
  CnNorthwest1: "cn-northwest-1",
} as const;
export type RegionAwsIoTTransferCertificateApi =
  | (typeof RegionAwsIoTTransferCertificateApi)[keyof typeof RegionAwsIoTTransferCertificateApi]
  | (string & {});

export const regionAwsIoTTransferCertificateApiSchema: EnumSchema<RegionAwsIoTTransferCertificateApi> =
  s.enumOf<RegionAwsIoTTransferCertificateApi>(RegionAwsIoTTransferCertificateApi);
