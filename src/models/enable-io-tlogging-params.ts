import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  logLevelEnableIoTLoggingParamsSchema,
  type LogLevelEnableIoTLoggingParams,
} from "./log-level-enable-io-tlogging-params.js";

/**
 * Parameters used when defining a mitigation action that enable Amazon Web Services IoT Core
 * logging.
 */
export type EnableIoTLoggingParams = {
  roleArnForLogging: string;
  logLevel: LogLevelEnableIoTLoggingParams;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const enableIoTLoggingParamsProperties: s.Shape<EnableIoTLoggingParams> = {
  roleArnForLogging: s.string(),
  logLevel: logLevelEnableIoTLoggingParamsSchema,
};

export const enableIoTLoggingParamsInternalSchema: Schema<EnableIoTLoggingParams> =
  s.object<EnableIoTLoggingParams>(enableIoTLoggingParamsProperties, { additionalProperties: s.json() });

export const enableIoTLoggingParamsSchema: Schema<EnableIoTLoggingParams> = s.lazySchema(() =>
  s.object<EnableIoTLoggingParams>(
    {
      ...enableIoTLoggingParamsProperties,
      roleArnForLogging: s.string().check(s.minLength(20), s.maxLength(2048)),
    },
    { additionalProperties: s.json() },
  ),
);
