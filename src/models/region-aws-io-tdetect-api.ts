import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const RegionAwsIoTDetectApi = {
  CnNorth1: "cn-north-1",
  CnNorthwest1: "cn-northwest-1",
} as const;
export type RegionAwsIoTDetectApi =
  | (typeof RegionAwsIoTDetectApi)[keyof typeof RegionAwsIoTDetectApi]
  | (string & {});

export const regionAwsIoTDetectApiSchema: EnumSchema<RegionAwsIoTDetectApi> =
  s.enumOf<RegionAwsIoTDetectApi>(RegionAwsIoTDetectApi);
