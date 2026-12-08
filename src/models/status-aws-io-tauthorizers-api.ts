import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusAwsIoTAuthorizersApi = {
  Active: "ACTIVE",
  Inactive: "INACTIVE",
} as const;
export type StatusAwsIoTAuthorizersApi =
  | (typeof StatusAwsIoTAuthorizersApi)[keyof typeof StatusAwsIoTAuthorizersApi]
  | (string & {});

export const statusAwsIoTAuthorizersApiSchema: EnumSchema<StatusAwsIoTAuthorizersApi> =
  s.enumOf<StatusAwsIoTAuthorizersApi>(StatusAwsIoTAuthorizersApi);
