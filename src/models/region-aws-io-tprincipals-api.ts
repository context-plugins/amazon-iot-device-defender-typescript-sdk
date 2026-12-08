import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const RegionAwsIoTPrincipalsApi = {
  CnNorth1: "cn-north-1",
  CnNorthwest1: "cn-northwest-1",
} as const;
export type RegionAwsIoTPrincipalsApi =
  | (typeof RegionAwsIoTPrincipalsApi)[keyof typeof RegionAwsIoTPrincipalsApi]
  | (string & {});

export const regionAwsIoTPrincipalsApiSchema: EnumSchema<RegionAwsIoTPrincipalsApi> =
  s.enumOf<RegionAwsIoTPrincipalsApi>(RegionAwsIoTPrincipalsApi);
