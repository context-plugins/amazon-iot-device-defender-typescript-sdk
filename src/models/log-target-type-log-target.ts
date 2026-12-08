import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The target type. */
export const LogTargetTypeLogTarget = {
  Default: "DEFAULT",
  ThingGroup: "THING_GROUP",
  ClientId: "CLIENT_ID",
  SourceIp: "SOURCE_IP",
  PrincipalId: "PRINCIPAL_ID",
} as const;
export type LogTargetTypeLogTarget =
  | (typeof LogTargetTypeLogTarget)[keyof typeof LogTargetTypeLogTarget]
  | (string & {});

export const logTargetTypeLogTargetSchema: EnumSchema<LogTargetTypeLogTarget> =
  s.enumOf<LogTargetTypeLogTarget>(LogTargetTypeLogTarget);
