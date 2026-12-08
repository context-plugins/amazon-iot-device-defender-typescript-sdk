import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { loggingOptionsPayloadSchema, type LoggingOptionsPayload } from "./logging-options-payload.js";

export type LoggingOptionsRequest = {
  /** Describes the logging options payload. */
  loggingOptionsPayload: LoggingOptionsPayload;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const loggingOptionsRequestSchema: Schema<LoggingOptionsRequest> = s.object<LoggingOptionsRequest>(
  {
    loggingOptionsPayload: loggingOptionsPayloadSchema,
  },
  { additionalProperties: s.json() },
);
