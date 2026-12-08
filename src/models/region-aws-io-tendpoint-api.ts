import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const RegionAwsIoTEndpointApi = {
  CnNorth1: "cn-north-1",
  CnNorthwest1: "cn-northwest-1",
} as const;
export type RegionAwsIoTEndpointApi =
  | (typeof RegionAwsIoTEndpointApi)[keyof typeof RegionAwsIoTEndpointApi]
  | (string & {});

export const regionAwsIoTEndpointApiSchema: EnumSchema<RegionAwsIoTEndpointApi> =
  s.enumOf<RegionAwsIoTEndpointApi>(RegionAwsIoTEndpointApi);
