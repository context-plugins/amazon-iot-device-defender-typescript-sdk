import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const RegionAwsIoTMitigationactionsApi = {
  CnNorth1: "cn-north-1",
  CnNorthwest1: "cn-northwest-1",
} as const;
export type RegionAwsIoTMitigationactionsApi =
  | (typeof RegionAwsIoTMitigationactionsApi)[keyof typeof RegionAwsIoTMitigationactionsApi]
  | (string & {});

export const regionAwsIoTMitigationactionsApiSchema: EnumSchema<RegionAwsIoTMitigationactionsApi> =
  s.enumOf<RegionAwsIoTMitigationactionsApi>(RegionAwsIoTMitigationactionsApi);
