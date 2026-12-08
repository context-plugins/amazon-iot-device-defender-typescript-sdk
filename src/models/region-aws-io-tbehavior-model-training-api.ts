import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const RegionAwsIoTBehaviorModelTrainingApi = {
  CnNorth1: "cn-north-1",
  CnNorthwest1: "cn-northwest-1",
} as const;
export type RegionAwsIoTBehaviorModelTrainingApi =
  | (typeof RegionAwsIoTBehaviorModelTrainingApi)[keyof typeof RegionAwsIoTBehaviorModelTrainingApi]
  | (string & {});

export const regionAwsIoTBehaviorModelTrainingApiSchema: EnumSchema<RegionAwsIoTBehaviorModelTrainingApi> =
  s.enumOf<RegionAwsIoTBehaviorModelTrainingApi>(RegionAwsIoTBehaviorModelTrainingApi);
