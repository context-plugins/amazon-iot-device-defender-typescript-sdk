import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const RegionAwsIoTPoliciesApi = {
  CnNorth1: "cn-north-1",
  CnNorthwest1: "cn-northwest-1",
} as const;
export type RegionAwsIoTPoliciesApi =
  | (typeof RegionAwsIoTPoliciesApi)[keyof typeof RegionAwsIoTPoliciesApi]
  | (string & {});

export const regionAwsIoTPoliciesApiSchema: EnumSchema<RegionAwsIoTPoliciesApi> =
  s.enumOf<RegionAwsIoTPoliciesApi>(RegionAwsIoTPoliciesApi);
