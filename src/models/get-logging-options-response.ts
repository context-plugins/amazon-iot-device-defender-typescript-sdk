import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  logLevelGetLoggingOptionsResponseSchema,
  type LogLevelGetLoggingOptionsResponse,
} from "./log-level-get-logging-options-response.js";

/** The output from the GetLoggingOptions operation. */
export type GetLoggingOptionsResponse = {
  roleArn?: string;
  logLevel?: LogLevelGetLoggingOptionsResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getLoggingOptionsResponseSchema: Schema<GetLoggingOptionsResponse> =
  s.object<GetLoggingOptionsResponse>(
    {
      roleArn: s.optional(s.string()),
      logLevel: s.optional(s.lazy(() => logLevelGetLoggingOptionsResponseSchema)),
    },
    { additionalProperties: s.json() },
  );
