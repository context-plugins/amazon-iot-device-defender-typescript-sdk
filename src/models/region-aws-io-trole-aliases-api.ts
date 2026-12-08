import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const RegionAwsIoTRoleAliasesApi = {
  CnNorth1: "cn-north-1",
  CnNorthwest1: "cn-northwest-1",
} as const;
export type RegionAwsIoTRoleAliasesApi =
  | (typeof RegionAwsIoTRoleAliasesApi)[keyof typeof RegionAwsIoTRoleAliasesApi]
  | (string & {});

export const regionAwsIoTRoleAliasesApiSchema: EnumSchema<RegionAwsIoTRoleAliasesApi> =
  s.enumOf<RegionAwsIoTRoleAliasesApi>(RegionAwsIoTRoleAliasesApi);
