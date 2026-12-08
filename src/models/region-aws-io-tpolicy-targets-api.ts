import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const RegionAwsIoTPolicyTargetsApi = {
  CnNorth1: "cn-north-1",
  CnNorthwest1: "cn-northwest-1",
} as const;
export type RegionAwsIoTPolicyTargetsApi =
  | (typeof RegionAwsIoTPolicyTargetsApi)[keyof typeof RegionAwsIoTPolicyTargetsApi]
  | (string & {});

export const regionAwsIoTPolicyTargetsApiSchema: EnumSchema<RegionAwsIoTPolicyTargetsApi> =
  s.enumOf<RegionAwsIoTPolicyTargetsApi>(RegionAwsIoTPolicyTargetsApi);
