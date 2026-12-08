import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const RegionAwsIoTMetricValuesApi = {
  CnNorth1: "cn-north-1",
  CnNorthwest1: "cn-northwest-1",
} as const;
export type RegionAwsIoTMetricValuesApi =
  | (typeof RegionAwsIoTMetricValuesApi)[keyof typeof RegionAwsIoTMetricValuesApi]
  | (string & {});

export const regionAwsIoTMetricValuesApiSchema: EnumSchema<RegionAwsIoTMetricValuesApi> =
  s.enumOf<RegionAwsIoTMetricValuesApi>(RegionAwsIoTMetricValuesApi);
