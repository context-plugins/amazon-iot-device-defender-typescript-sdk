import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const RegionAwsIoTStreamsApi = {
  CnNorth1: "cn-north-1",
  CnNorthwest1: "cn-northwest-1",
} as const;
export type RegionAwsIoTStreamsApi =
  | (typeof RegionAwsIoTStreamsApi)[keyof typeof RegionAwsIoTStreamsApi]
  | (string & {});

export const regionAwsIoTStreamsApiSchema: EnumSchema<RegionAwsIoTStreamsApi> =
  s.enumOf<RegionAwsIoTStreamsApi>(RegionAwsIoTStreamsApi);
