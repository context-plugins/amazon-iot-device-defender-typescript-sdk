import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const RegionAwsIoTRulesApi = {
  CnNorth1: "cn-north-1",
  CnNorthwest1: "cn-northwest-1",
} as const;
export type RegionAwsIoTRulesApi =
  | (typeof RegionAwsIoTRulesApi)[keyof typeof RegionAwsIoTRulesApi]
  | (string & {});

export const regionAwsIoTRulesApiSchema: EnumSchema<RegionAwsIoTRulesApi> =
  s.enumOf<RegionAwsIoTRulesApi>(RegionAwsIoTRulesApi);
