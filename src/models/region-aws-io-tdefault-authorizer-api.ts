import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const RegionAwsIoTDefaultAuthorizerApi = {
  CnNorth1: "cn-north-1",
  CnNorthwest1: "cn-northwest-1",
} as const;
export type RegionAwsIoTDefaultAuthorizerApi =
  | (typeof RegionAwsIoTDefaultAuthorizerApi)[keyof typeof RegionAwsIoTDefaultAuthorizerApi]
  | (string & {});

export const regionAwsIoTDefaultAuthorizerApiSchema: EnumSchema<RegionAwsIoTDefaultAuthorizerApi> =
  s.enumOf<RegionAwsIoTDefaultAuthorizerApi>(RegionAwsIoTDefaultAuthorizerApi);
