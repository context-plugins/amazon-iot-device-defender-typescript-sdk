import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const RegionAwsIoTViolationsApi = {
  CnNorth1: "cn-north-1",
  CnNorthwest1: "cn-northwest-1",
} as const;
export type RegionAwsIoTViolationsApi =
  | (typeof RegionAwsIoTViolationsApi)[keyof typeof RegionAwsIoTViolationsApi]
  | (string & {});

export const regionAwsIoTViolationsApiSchema: EnumSchema<RegionAwsIoTViolationsApi> =
  s.enumOf<RegionAwsIoTViolationsApi>(RegionAwsIoTViolationsApi);
