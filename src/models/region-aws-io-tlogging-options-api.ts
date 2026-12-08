import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const RegionAwsIoTLoggingOptionsApi = {
  CnNorth1: "cn-north-1",
  CnNorthwest1: "cn-northwest-1",
} as const;
export type RegionAwsIoTLoggingOptionsApi =
  | (typeof RegionAwsIoTLoggingOptionsApi)[keyof typeof RegionAwsIoTLoggingOptionsApi]
  | (string & {});

export const regionAwsIoTLoggingOptionsApiSchema: EnumSchema<RegionAwsIoTLoggingOptionsApi> =
  s.enumOf<RegionAwsIoTLoggingOptionsApi>(RegionAwsIoTLoggingOptionsApi);
