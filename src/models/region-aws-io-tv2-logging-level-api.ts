import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const RegionAwsIoTV2LoggingLevelApi = {
  CnNorth1: "cn-north-1",
  CnNorthwest1: "cn-northwest-1",
} as const;
export type RegionAwsIoTV2LoggingLevelApi =
  | (typeof RegionAwsIoTV2LoggingLevelApi)[keyof typeof RegionAwsIoTV2LoggingLevelApi]
  | (string & {});

export const regionAwsIoTv2LoggingLevelApiSchema: EnumSchema<RegionAwsIoTV2LoggingLevelApi> =
  s.enumOf<RegionAwsIoTV2LoggingLevelApi>(RegionAwsIoTV2LoggingLevelApi);
