import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The default log level. */
export const LogLevelGetV2LoggingOptionsResponse = {
  Debug: "DEBUG",
  Info: "INFO",
  Error: "ERROR",
  Warn: "WARN",
  Disabled: "DISABLED",
} as const;
export type LogLevelGetV2LoggingOptionsResponse =
  | (typeof LogLevelGetV2LoggingOptionsResponse)[keyof typeof LogLevelGetV2LoggingOptionsResponse]
  | (string & {});

export const logLevelGetV2LoggingOptionsResponseSchema: EnumSchema<LogLevelGetV2LoggingOptionsResponse> =
  s.enumOf<LogLevelGetV2LoggingOptionsResponse>(LogLevelGetV2LoggingOptionsResponse);
