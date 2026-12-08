import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const RegionAwsIoTConfirmdestinationApi = {
  CnNorth1: "cn-north-1",
  CnNorthwest1: "cn-northwest-1",
} as const;
export type RegionAwsIoTConfirmdestinationApi =
  | (typeof RegionAwsIoTConfirmdestinationApi)[keyof typeof RegionAwsIoTConfirmdestinationApi]
  | (string & {});

export const regionAwsIoTConfirmdestinationApiSchema: EnumSchema<RegionAwsIoTConfirmdestinationApi> =
  s.enumOf<RegionAwsIoTConfirmdestinationApi>(RegionAwsIoTConfirmdestinationApi);
