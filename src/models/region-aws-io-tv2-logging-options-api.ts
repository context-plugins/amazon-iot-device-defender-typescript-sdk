import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const RegionAwsIoTV2LoggingOptionsApi = {
  CnNorth1: "cn-north-1",
  CnNorthwest1: "cn-northwest-1",
} as const;
export type RegionAwsIoTV2LoggingOptionsApi =
  | (typeof RegionAwsIoTV2LoggingOptionsApi)[keyof typeof RegionAwsIoTV2LoggingOptionsApi]
  | (string & {});

export const regionAwsIoTv2LoggingOptionsApiSchema: EnumSchema<RegionAwsIoTV2LoggingOptionsApi> =
  s.enumOf<RegionAwsIoTV2LoggingOptionsApi>(RegionAwsIoTV2LoggingOptionsApi);
