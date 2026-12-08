import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const RegionAwsIoTUntagApi = {
  CnNorth1: "cn-north-1",
  CnNorthwest1: "cn-northwest-1",
} as const;
export type RegionAwsIoTUntagApi =
  | (typeof RegionAwsIoTUntagApi)[keyof typeof RegionAwsIoTUntagApi]
  | (string & {});

export const regionAwsIoTUntagApiSchema: EnumSchema<RegionAwsIoTUntagApi> =
  s.enumOf<RegionAwsIoTUntagApi>(RegionAwsIoTUntagApi);
