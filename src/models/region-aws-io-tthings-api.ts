import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const RegionAwsIoTThingsApi = {
  CnNorth1: "cn-north-1",
  CnNorthwest1: "cn-northwest-1",
} as const;
export type RegionAwsIoTThingsApi =
  | (typeof RegionAwsIoTThingsApi)[keyof typeof RegionAwsIoTThingsApi]
  | (string & {});

export const regionAwsIoTThingsApiSchema: EnumSchema<RegionAwsIoTThingsApi> =
  s.enumOf<RegionAwsIoTThingsApi>(RegionAwsIoTThingsApi);
