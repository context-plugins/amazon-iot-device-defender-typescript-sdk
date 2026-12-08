import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const RegionAwsIoTCustomMetricsApi = {
  CnNorth1: "cn-north-1",
  CnNorthwest1: "cn-northwest-1",
} as const;
export type RegionAwsIoTCustomMetricsApi =
  | (typeof RegionAwsIoTCustomMetricsApi)[keyof typeof RegionAwsIoTCustomMetricsApi]
  | (string & {});

export const regionAwsIoTCustomMetricsApiSchema: EnumSchema<RegionAwsIoTCustomMetricsApi> =
  s.enumOf<RegionAwsIoTCustomMetricsApi>(RegionAwsIoTCustomMetricsApi);
