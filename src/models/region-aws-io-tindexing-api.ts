import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const RegionAwsIoTIndexingApi = {
  CnNorth1: "cn-north-1",
  CnNorthwest1: "cn-northwest-1",
} as const;
export type RegionAwsIoTIndexingApi =
  | (typeof RegionAwsIoTIndexingApi)[keyof typeof RegionAwsIoTIndexingApi]
  | (string & {});

export const regionAwsIoTIndexingApiSchema: EnumSchema<RegionAwsIoTIndexingApi> =
  s.enumOf<RegionAwsIoTIndexingApi>(RegionAwsIoTIndexingApi);
