import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const RegionAwsIoTDimensionsApi = {
  CnNorth1: "cn-north-1",
  CnNorthwest1: "cn-northwest-1",
} as const;
export type RegionAwsIoTDimensionsApi =
  | (typeof RegionAwsIoTDimensionsApi)[keyof typeof RegionAwsIoTDimensionsApi]
  | (string & {});

export const regionAwsIoTDimensionsApiSchema: EnumSchema<RegionAwsIoTDimensionsApi> =
  s.enumOf<RegionAwsIoTDimensionsApi>(RegionAwsIoTDimensionsApi);
