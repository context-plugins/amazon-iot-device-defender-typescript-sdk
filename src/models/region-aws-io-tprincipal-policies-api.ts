import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const RegionAwsIoTPrincipalPoliciesApi = {
  CnNorth1: "cn-north-1",
  CnNorthwest1: "cn-northwest-1",
} as const;
export type RegionAwsIoTPrincipalPoliciesApi =
  | (typeof RegionAwsIoTPrincipalPoliciesApi)[keyof typeof RegionAwsIoTPrincipalPoliciesApi]
  | (string & {});

export const regionAwsIoTPrincipalPoliciesApiSchema: EnumSchema<RegionAwsIoTPrincipalPoliciesApi> =
  s.enumOf<RegionAwsIoTPrincipalPoliciesApi>(RegionAwsIoTPrincipalPoliciesApi);
