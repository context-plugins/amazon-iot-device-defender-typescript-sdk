import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * Specifies the amount of time each device has to finish its execution of the job. A timer is
 * started when the job execution status is set to <code>IN_PROGRESS</code>. If the job execution
 * status is not set to another terminal state before the timer expires, it will be automatically
 * set to <code>TIMED_OUT</code>.
 */
export type AwsJobTimeoutConfig = {
  inProgressTimeoutInMinutes?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const awsJobTimeoutConfigSchema: Schema<AwsJobTimeoutConfig> = s.object<AwsJobTimeoutConfig>(
  {
    inProgressTimeoutInMinutes: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
