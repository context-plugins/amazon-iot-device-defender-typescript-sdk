import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  logLevelLoggingOptionsPayloadSchema,
  type LogLevelLoggingOptionsPayload,
} from "./log-level-logging-options-payload.js";

/** Describes the logging options payload. */
export type LoggingOptionsPayload = {
  roleArn?: string;
  logLevel?: LogLevelLoggingOptionsPayload;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const loggingOptionsPayloadSchema: Schema<LoggingOptionsPayload> = s.object<LoggingOptionsPayload>(
  {
    roleArn: s.optional(s.string()),
    logLevel: s.optional(s.lazy(() => logLevelLoggingOptionsPayloadSchema)),
  },
  { additionalProperties: s.json() },
);
