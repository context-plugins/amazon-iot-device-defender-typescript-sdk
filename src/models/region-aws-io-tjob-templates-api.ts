import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const RegionAwsIoTJobTemplatesApi = {
  CnNorth1: "cn-north-1",
  CnNorthwest1: "cn-northwest-1",
} as const;
export type RegionAwsIoTJobTemplatesApi =
  | (typeof RegionAwsIoTJobTemplatesApi)[keyof typeof RegionAwsIoTJobTemplatesApi]
  | (string & {});

export const regionAwsIoTJobTemplatesApiSchema: EnumSchema<RegionAwsIoTJobTemplatesApi> =
  s.enumOf<RegionAwsIoTJobTemplatesApi>(RegionAwsIoTJobTemplatesApi);
