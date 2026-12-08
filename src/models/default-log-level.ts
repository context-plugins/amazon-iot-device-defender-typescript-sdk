import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The default logging level. */
export const DefaultLogLevel = {
  Debug: "DEBUG",
  Info: "INFO",
  Error: "ERROR",
  Warn: "WARN",
  Disabled: "DISABLED",
} as const;
export type DefaultLogLevel = (typeof DefaultLogLevel)[keyof typeof DefaultLogLevel] | (string & {});

export const defaultLogLevelSchema: EnumSchema<DefaultLogLevel> = s.enumOf<DefaultLogLevel>(DefaultLogLevel);
