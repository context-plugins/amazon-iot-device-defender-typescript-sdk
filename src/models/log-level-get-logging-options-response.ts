import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The logging level. */
export const LogLevelGetLoggingOptionsResponse = {
  Debug: "DEBUG",
  Info: "INFO",
  Error: "ERROR",
  Warn: "WARN",
  Disabled: "DISABLED",
} as const;
export type LogLevelGetLoggingOptionsResponse =
  | (typeof LogLevelGetLoggingOptionsResponse)[keyof typeof LogLevelGetLoggingOptionsResponse]
  | (string & {});

export const logLevelGetLoggingOptionsResponseSchema: EnumSchema<LogLevelGetLoggingOptionsResponse> =
  s.enumOf<LogLevelGetLoggingOptionsResponse>(LogLevelGetLoggingOptionsResponse);
