import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  logLevelEnableIoTLoggingParamsSchema,
  type LogLevelEnableIoTLoggingParams,
} from "./log-level-enable-io-tlogging-params.js";

export type EnableIoTLoggingParamsVariantGknfia = {
  roleArnForLogging: string;
  logLevel: LogLevelEnableIoTLoggingParams;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const enableIoTLoggingParamsVariantGknfiaProperties: s.Shape<EnableIoTLoggingParamsVariantGknfia> = {
  roleArnForLogging: s.string(),
  logLevel: logLevelEnableIoTLoggingParamsSchema,
};

export const enableIoTLoggingParamsVariantGknfiaInternalSchema: Schema<EnableIoTLoggingParamsVariantGknfia> =
  s.object<EnableIoTLoggingParamsVariantGknfia>(enableIoTLoggingParamsVariantGknfiaProperties, {
    additionalProperties: s.json(),
  });

export const enableIoTLoggingParamsVariantGknfiaSchema: Schema<EnableIoTLoggingParamsVariantGknfia> =
  s.lazySchema(() =>
    s.object<EnableIoTLoggingParamsVariantGknfia>(
      {
        ...enableIoTLoggingParamsVariantGknfiaProperties,
        roleArnForLogging: s.string().check(s.minLength(20), s.maxLength(2048)),
      },
      { additionalProperties: s.json() },
    ),
  );
