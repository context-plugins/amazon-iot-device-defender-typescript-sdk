import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const RegionAwsIoTAuthorizerApi = {
  CnNorth1: "cn-north-1",
  CnNorthwest1: "cn-northwest-1",
} as const;
export type RegionAwsIoTAuthorizerApi =
  | (typeof RegionAwsIoTAuthorizerApi)[keyof typeof RegionAwsIoTAuthorizerApi]
  | (string & {});

export const regionAwsIoTAuthorizerApiSchema: EnumSchema<RegionAwsIoTAuthorizerApi> =
  s.enumOf<RegionAwsIoTAuthorizerApi>(RegionAwsIoTAuthorizerApi);
