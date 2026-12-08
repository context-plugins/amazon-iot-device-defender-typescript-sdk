import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TimeoutConfigJob = {
  inProgressTimeoutInMinutes?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const timeoutConfigJobSchema: Schema<TimeoutConfigJob> = s.object<TimeoutConfigJob>(
  {
    inProgressTimeoutInMinutes: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
