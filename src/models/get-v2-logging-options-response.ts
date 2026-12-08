import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  logLevelGetV2LoggingOptionsResponseSchema,
  type LogLevelGetV2LoggingOptionsResponse,
} from "./log-level-get-v2-logging-options-response.js";

export type GetV2LoggingOptionsResponse = {
  roleArn?: string;
  defaultLogLevel?: LogLevelGetV2LoggingOptionsResponse;
  disableAllLogs?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getV2LoggingOptionsResponseSchema: Schema<GetV2LoggingOptionsResponse> =
  s.object<GetV2LoggingOptionsResponse>(
    {
      roleArn: s.optional(s.string()),
      defaultLogLevel: s.optional(s.lazy(() => logLevelGetV2LoggingOptionsResponseSchema)),
      disableAllLogs: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
