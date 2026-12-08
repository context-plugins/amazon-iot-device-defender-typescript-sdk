import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const RegionAwsIoTThingTypesApi = {
  CnNorth1: "cn-north-1",
  CnNorthwest1: "cn-northwest-1",
} as const;
export type RegionAwsIoTThingTypesApi =
  | (typeof RegionAwsIoTThingTypesApi)[keyof typeof RegionAwsIoTThingTypesApi]
  | (string & {});

export const regionAwsIoTThingTypesApiSchema: EnumSchema<RegionAwsIoTThingTypesApi> =
  s.enumOf<RegionAwsIoTThingTypesApi>(RegionAwsIoTThingTypesApi);
