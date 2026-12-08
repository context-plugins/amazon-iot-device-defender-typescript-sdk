import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const RegionAwsIoTProvisioningTemplatesApi = {
  CnNorth1: "cn-north-1",
  CnNorthwest1: "cn-northwest-1",
} as const;
export type RegionAwsIoTProvisioningTemplatesApi =
  | (typeof RegionAwsIoTProvisioningTemplatesApi)[keyof typeof RegionAwsIoTProvisioningTemplatesApi]
  | (string & {});

export const regionAwsIoTProvisioningTemplatesApiSchema: EnumSchema<RegionAwsIoTProvisioningTemplatesApi> =
  s.enumOf<RegionAwsIoTProvisioningTemplatesApi>(RegionAwsIoTProvisioningTemplatesApi);
