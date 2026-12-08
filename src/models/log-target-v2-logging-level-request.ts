import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { logTargetTypeLogTargetSchema, type LogTargetTypeLogTarget } from "./log-target-type-log-target.js";

/** A log target. */
export type LogTargetV2LoggingLevelRequest = {
  targetType?: LogTargetTypeLogTarget;
  targetName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const logTargetV2LoggingLevelRequestSchema: Schema<LogTargetV2LoggingLevelRequest> =
  s.object<LogTargetV2LoggingLevelRequest>(
    {
      targetType: s.optional(s.lazy(() => logTargetTypeLogTargetSchema)),
      targetName: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
