import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies the type of information to be logged. */
export const LogLevelEnableIoTLoggingParams = {
  Debug: "DEBUG",
  Info: "INFO",
  Error: "ERROR",
  Warn: "WARN",
  Disabled: "DISABLED",
} as const;
export type LogLevelEnableIoTLoggingParams =
  | (typeof LogLevelEnableIoTLoggingParams)[keyof typeof LogLevelEnableIoTLoggingParams]
  | (string & {});

export const logLevelEnableIoTLoggingParamsSchema: EnumSchema<LogLevelEnableIoTLoggingParams> =
  s.enumOf<LogLevelEnableIoTLoggingParams>(LogLevelEnableIoTLoggingParams);
