import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const RegionAwsIoTEventConfigurationsApi = {
  CnNorth1: "cn-north-1",
  CnNorthwest1: "cn-northwest-1",
} as const;
export type RegionAwsIoTEventConfigurationsApi =
  | (typeof RegionAwsIoTEventConfigurationsApi)[keyof typeof RegionAwsIoTEventConfigurationsApi]
  | (string & {});

export const regionAwsIoTEventConfigurationsApiSchema: EnumSchema<RegionAwsIoTEventConfigurationsApi> =
  s.enumOf<RegionAwsIoTEventConfigurationsApi>(RegionAwsIoTEventConfigurationsApi);
