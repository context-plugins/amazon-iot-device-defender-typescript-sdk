import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const RegionAwsIoTPolicyPrincipalsApi = {
  CnNorth1: "cn-north-1",
  CnNorthwest1: "cn-northwest-1",
} as const;
export type RegionAwsIoTPolicyPrincipalsApi =
  | (typeof RegionAwsIoTPolicyPrincipalsApi)[keyof typeof RegionAwsIoTPolicyPrincipalsApi]
  | (string & {});

export const regionAwsIoTPolicyPrincipalsApiSchema: EnumSchema<RegionAwsIoTPolicyPrincipalsApi> =
  s.enumOf<RegionAwsIoTPolicyPrincipalsApi>(RegionAwsIoTPolicyPrincipalsApi);
