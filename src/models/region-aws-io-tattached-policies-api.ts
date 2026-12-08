import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const RegionAwsIoTAttachedPoliciesApi = {
  CnNorth1: "cn-north-1",
  CnNorthwest1: "cn-northwest-1",
} as const;
export type RegionAwsIoTAttachedPoliciesApi =
  | (typeof RegionAwsIoTAttachedPoliciesApi)[keyof typeof RegionAwsIoTAttachedPoliciesApi]
  | (string & {});

export const regionAwsIoTAttachedPoliciesApiSchema: EnumSchema<RegionAwsIoTAttachedPoliciesApi> =
  s.enumOf<RegionAwsIoTAttachedPoliciesApi>(RegionAwsIoTAttachedPoliciesApi);
