import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const RegionAwsIoTEffectivePoliciesApi = {
  CnNorth1: "cn-north-1",
  CnNorthwest1: "cn-northwest-1",
} as const;
export type RegionAwsIoTEffectivePoliciesApi =
  | (typeof RegionAwsIoTEffectivePoliciesApi)[keyof typeof RegionAwsIoTEffectivePoliciesApi]
  | (string & {});

export const regionAwsIoTEffectivePoliciesApiSchema: EnumSchema<RegionAwsIoTEffectivePoliciesApi> =
  s.enumOf<RegionAwsIoTEffectivePoliciesApi>(RegionAwsIoTEffectivePoliciesApi);
