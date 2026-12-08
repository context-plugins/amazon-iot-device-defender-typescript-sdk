import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const RegionAwsIoTAcceptCertificateTransferApi = {
  CnNorth1: "cn-north-1",
  CnNorthwest1: "cn-northwest-1",
} as const;
export type RegionAwsIoTAcceptCertificateTransferApi =
  | (typeof RegionAwsIoTAcceptCertificateTransferApi)[keyof typeof RegionAwsIoTAcceptCertificateTransferApi]
  | (string & {});

export const regionAwsIoTAcceptCertificateTransferApiSchema: EnumSchema<RegionAwsIoTAcceptCertificateTransferApi> =
  s.enumOf<RegionAwsIoTAcceptCertificateTransferApi>(RegionAwsIoTAcceptCertificateTransferApi);
