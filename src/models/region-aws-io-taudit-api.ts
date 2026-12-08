import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const RegionAwsIoTAuditApi = {
  CnNorth1: "cn-north-1",
  CnNorthwest1: "cn-northwest-1",
} as const;
export type RegionAwsIoTAuditApi =
  | (typeof RegionAwsIoTAuditApi)[keyof typeof RegionAwsIoTAuditApi]
  | (string & {});

export const regionAwsIoTAuditApiSchema: EnumSchema<RegionAwsIoTAuditApi> =
  s.enumOf<RegionAwsIoTAuditApi>(RegionAwsIoTAuditApi);
