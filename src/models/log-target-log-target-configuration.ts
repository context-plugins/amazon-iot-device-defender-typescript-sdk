import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { logTargetTypeLogTargetSchema, type LogTargetTypeLogTarget } from "./log-target-type-log-target.js";

export type LogTargetLogTargetConfiguration = {
  targetType: LogTargetTypeLogTarget;
  targetName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const logTargetLogTargetConfigurationSchema: Schema<LogTargetLogTargetConfiguration> =
  s.object<LogTargetLogTargetConfiguration>(
    {
      targetType: logTargetTypeLogTargetSchema,
      targetName: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
