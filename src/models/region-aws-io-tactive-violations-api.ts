import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const RegionAwsIoTActiveViolationsApi = {
  CnNorth1: "cn-north-1",
  CnNorthwest1: "cn-northwest-1",
} as const;
export type RegionAwsIoTActiveViolationsApi =
  | (typeof RegionAwsIoTActiveViolationsApi)[keyof typeof RegionAwsIoTActiveViolationsApi]
  | (string & {});

export const regionAwsIoTActiveViolationsApiSchema: EnumSchema<RegionAwsIoTActiveViolationsApi> =
  s.enumOf<RegionAwsIoTActiveViolationsApi>(RegionAwsIoTActiveViolationsApi);
