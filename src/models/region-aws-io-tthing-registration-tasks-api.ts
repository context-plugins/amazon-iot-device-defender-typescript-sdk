import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const RegionAwsIoTThingRegistrationTasksApi = {
  CnNorth1: "cn-north-1",
  CnNorthwest1: "cn-northwest-1",
} as const;
export type RegionAwsIoTThingRegistrationTasksApi =
  | (typeof RegionAwsIoTThingRegistrationTasksApi)[keyof typeof RegionAwsIoTThingRegistrationTasksApi]
  | (string & {});

export const regionAwsIoTThingRegistrationTasksApiSchema: EnumSchema<RegionAwsIoTThingRegistrationTasksApi> =
  s.enumOf<RegionAwsIoTThingRegistrationTasksApi>(RegionAwsIoTThingRegistrationTasksApi);
