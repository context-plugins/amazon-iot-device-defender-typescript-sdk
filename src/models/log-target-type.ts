import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const LogTargetType = {
  Default: "DEFAULT",
  ThingGroup: "THING_GROUP",
  ClientId: "CLIENT_ID",
  SourceIp: "SOURCE_IP",
  PrincipalId: "PRINCIPAL_ID",
} as const;
export type LogTargetType = (typeof LogTargetType)[keyof typeof LogTargetType] | (string & {});

export const logTargetTypeSchema: EnumSchema<LogTargetType> = s.enumOf<LogTargetType>(LogTargetType);
