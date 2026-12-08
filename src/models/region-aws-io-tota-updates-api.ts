import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const RegionAwsIoTOtaUpdatesApi = {
  CnNorth1: "cn-north-1",
  CnNorthwest1: "cn-northwest-1",
} as const;
export type RegionAwsIoTOtaUpdatesApi =
  | (typeof RegionAwsIoTOtaUpdatesApi)[keyof typeof RegionAwsIoTOtaUpdatesApi]
  | (string & {});

export const regionAwsIoTOtaUpdatesApiSchema: EnumSchema<RegionAwsIoTOtaUpdatesApi> =
  s.enumOf<RegionAwsIoTOtaUpdatesApi>(RegionAwsIoTOtaUpdatesApi);
