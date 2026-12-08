import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const RegionAwsIoTFleetMetricApi = {
  CnNorth1: "cn-north-1",
  CnNorthwest1: "cn-northwest-1",
} as const;
export type RegionAwsIoTFleetMetricApi =
  | (typeof RegionAwsIoTFleetMetricApi)[keyof typeof RegionAwsIoTFleetMetricApi]
  | (string & {});

export const regionAwsIoTFleetMetricApiSchema: EnumSchema<RegionAwsIoTFleetMetricApi> =
  s.enumOf<RegionAwsIoTFleetMetricApi>(RegionAwsIoTFleetMetricApi);
