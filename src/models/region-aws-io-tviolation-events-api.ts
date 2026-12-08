import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const RegionAwsIoTViolationEventsApi = {
  CnNorth1: "cn-north-1",
  CnNorthwest1: "cn-northwest-1",
} as const;
export type RegionAwsIoTViolationEventsApi =
  | (typeof RegionAwsIoTViolationEventsApi)[keyof typeof RegionAwsIoTViolationEventsApi]
  | (string & {});

export const regionAwsIoTViolationEventsApiSchema: EnumSchema<RegionAwsIoTViolationEventsApi> =
  s.enumOf<RegionAwsIoTViolationEventsApi>(RegionAwsIoTViolationEventsApi);
