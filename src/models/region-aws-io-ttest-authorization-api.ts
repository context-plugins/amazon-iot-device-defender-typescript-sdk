import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const RegionAwsIoTTestAuthorizationApi = {
  CnNorth1: "cn-north-1",
  CnNorthwest1: "cn-northwest-1",
} as const;
export type RegionAwsIoTTestAuthorizationApi =
  | (typeof RegionAwsIoTTestAuthorizationApi)[keyof typeof RegionAwsIoTTestAuthorizationApi]
  | (string & {});

export const regionAwsIoTTestAuthorizationApiSchema: EnumSchema<RegionAwsIoTTestAuthorizationApi> =
  s.enumOf<RegionAwsIoTTestAuthorizationApi>(RegionAwsIoTTestAuthorizationApi);
