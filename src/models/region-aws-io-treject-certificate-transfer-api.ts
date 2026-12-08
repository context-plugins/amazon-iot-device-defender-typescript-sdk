import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const RegionAwsIoTRejectCertificateTransferApi = {
  CnNorth1: "cn-north-1",
  CnNorthwest1: "cn-northwest-1",
} as const;
export type RegionAwsIoTRejectCertificateTransferApi =
  | (typeof RegionAwsIoTRejectCertificateTransferApi)[keyof typeof RegionAwsIoTRejectCertificateTransferApi]
  | (string & {});

export const regionAwsIoTRejectCertificateTransferApiSchema: EnumSchema<RegionAwsIoTRejectCertificateTransferApi> =
  s.enumOf<RegionAwsIoTRejectCertificateTransferApi>(RegionAwsIoTRejectCertificateTransferApi);
