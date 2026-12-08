import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  logLevelLogTargetConfigurationSchema,
  type LogLevelLogTargetConfiguration,
} from "./log-level-log-target-configuration.js";
import {
  logTargetLogTargetConfigurationSchema,
  type LogTargetLogTargetConfiguration,
} from "./log-target-log-target-configuration.js";

/** The target configuration. */
export type LogTargetConfiguration = {
  logTarget?: LogTargetLogTargetConfiguration;
  logLevel?: LogLevelLogTargetConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const logTargetConfigurationSchema: Schema<LogTargetConfiguration> = s.object<LogTargetConfiguration>(
  {
    logTarget: s.optional(s.lazy(() => logTargetLogTargetConfigurationSchema)),
    logLevel: s.optional(s.lazy(() => logLevelLogTargetConfigurationSchema)),
  },
  { additionalProperties: s.json() },
);
