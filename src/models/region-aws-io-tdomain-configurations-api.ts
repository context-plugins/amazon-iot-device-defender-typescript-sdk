import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const RegionAwsIoTDomainConfigurationsApi = {
  CnNorth1: "cn-north-1",
  CnNorthwest1: "cn-northwest-1",
} as const;
export type RegionAwsIoTDomainConfigurationsApi =
  | (typeof RegionAwsIoTDomainConfigurationsApi)[keyof typeof RegionAwsIoTDomainConfigurationsApi]
  | (string & {});

export const regionAwsIoTDomainConfigurationsApiSchema: EnumSchema<RegionAwsIoTDomainConfigurationsApi> =
  s.enumOf<RegionAwsIoTDomainConfigurationsApi>(RegionAwsIoTDomainConfigurationsApi);
