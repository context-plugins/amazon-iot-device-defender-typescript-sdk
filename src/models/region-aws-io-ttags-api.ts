import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const RegionAwsIoTTagsApi = {
  CnNorth1: "cn-north-1",
  CnNorthwest1: "cn-northwest-1",
} as const;
export type RegionAwsIoTTagsApi =
  | (typeof RegionAwsIoTTagsApi)[keyof typeof RegionAwsIoTTagsApi]
  | (string & {});

export const regionAwsIoTTagsApiSchema: EnumSchema<RegionAwsIoTTagsApi> =
  s.enumOf<RegionAwsIoTTagsApi>(RegionAwsIoTTagsApi);
