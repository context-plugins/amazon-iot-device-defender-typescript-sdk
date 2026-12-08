import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const RegionAwsIoTIndicesApi = {
  CnNorth1: "cn-north-1",
  CnNorthwest1: "cn-northwest-1",
} as const;
export type RegionAwsIoTIndicesApi =
  | (typeof RegionAwsIoTIndicesApi)[keyof typeof RegionAwsIoTIndicesApi]
  | (string & {});

export const regionAwsIoTIndicesApiSchema: EnumSchema<RegionAwsIoTIndicesApi> =
  s.enumOf<RegionAwsIoTIndicesApi>(RegionAwsIoTIndicesApi);
