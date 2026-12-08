import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const RegionAwsIoTManagedJobTemplatesApi = {
  CnNorth1: "cn-north-1",
  CnNorthwest1: "cn-northwest-1",
} as const;
export type RegionAwsIoTManagedJobTemplatesApi =
  | (typeof RegionAwsIoTManagedJobTemplatesApi)[keyof typeof RegionAwsIoTManagedJobTemplatesApi]
  | (string & {});

export const regionAwsIoTManagedJobTemplatesApiSchema: EnumSchema<RegionAwsIoTManagedJobTemplatesApi> =
  s.enumOf<RegionAwsIoTManagedJobTemplatesApi>(RegionAwsIoTManagedJobTemplatesApi);
