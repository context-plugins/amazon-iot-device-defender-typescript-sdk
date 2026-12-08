import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const RegionAwsIoTJobsApi = {
  CnNorth1: "cn-north-1",
  CnNorthwest1: "cn-northwest-1",
} as const;
export type RegionAwsIoTJobsApi =
  | (typeof RegionAwsIoTJobsApi)[keyof typeof RegionAwsIoTJobsApi]
  | (string & {});

export const regionAwsIoTJobsApiSchema: EnumSchema<RegionAwsIoTJobsApi> =
  s.enumOf<RegionAwsIoTJobsApi>(RegionAwsIoTJobsApi);
