import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  logLevelV2LoggingLevelRequestSchema,
  type LogLevelV2LoggingLevelRequest,
} from "./log-level-v2-logging-level-request.js";
import {
  logTargetV2LoggingLevelRequestSchema,
  type LogTargetV2LoggingLevelRequest,
} from "./log-target-v2-logging-level-request.js";

export type V2LoggingLevelRequest = {
  /** A log target. */
  logTarget: LogTargetV2LoggingLevelRequest;
  /** The log level. */
  logLevel: LogLevelV2LoggingLevelRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2LoggingLevelRequestSchema: Schema<V2LoggingLevelRequest> = s.object<V2LoggingLevelRequest>(
  {
    logTarget: logTargetV2LoggingLevelRequestSchema,
    logLevel: logLevelV2LoggingLevelRequestSchema,
  },
  { additionalProperties: s.json() },
);
