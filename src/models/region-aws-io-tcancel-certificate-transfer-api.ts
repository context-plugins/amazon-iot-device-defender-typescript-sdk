import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const RegionAwsIoTCancelCertificateTransferApi = {
  CnNorth1: "cn-north-1",
  CnNorthwest1: "cn-northwest-1",
} as const;
export type RegionAwsIoTCancelCertificateTransferApi =
  | (typeof RegionAwsIoTCancelCertificateTransferApi)[keyof typeof RegionAwsIoTCancelCertificateTransferApi]
  | (string & {});

export const regionAwsIoTCancelCertificateTransferApiSchema: EnumSchema<RegionAwsIoTCancelCertificateTransferApi> =
  s.enumOf<RegionAwsIoTCancelCertificateTransferApi>(RegionAwsIoTCancelCertificateTransferApi);
