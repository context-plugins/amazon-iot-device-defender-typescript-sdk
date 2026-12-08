import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const RegionAwsIoTTargetPoliciesApi = {
  CnNorth1: "cn-north-1",
  CnNorthwest1: "cn-northwest-1",
} as const;
export type RegionAwsIoTTargetPoliciesApi =
  | (typeof RegionAwsIoTTargetPoliciesApi)[keyof typeof RegionAwsIoTTargetPoliciesApi]
  | (string & {});

export const regionAwsIoTTargetPoliciesApiSchema: EnumSchema<RegionAwsIoTTargetPoliciesApi> =
  s.enumOf<RegionAwsIoTTargetPoliciesApi>(RegionAwsIoTTargetPoliciesApi);
