import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  exponentialRateInternalSchema,
  exponentialRateSchema,
  type ExponentialRate,
} from "./exponential-rate.js";

/** Allows you to create a staged rollout of a job. */
export type JobExecutionsRolloutConfig = {
  maximumPerMinute?: number;
  exponentialRate?: ExponentialRate;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const jobExecutionsRolloutConfigProperties: s.Shape<JobExecutionsRolloutConfig> = {
  maximumPerMinute: s.optional(s.int()),
  exponentialRate: s.optional(s.lazy(() => exponentialRateInternalSchema)),
};

export const jobExecutionsRolloutConfigInternalSchema: Schema<JobExecutionsRolloutConfig> =
  s.object<JobExecutionsRolloutConfig>(jobExecutionsRolloutConfigProperties, {
    additionalProperties: s.json(),
  });

export const jobExecutionsRolloutConfigSchema: Schema<JobExecutionsRolloutConfig> = s.lazySchema(() =>
  s.object<JobExecutionsRolloutConfig>(
    {
      ...jobExecutionsRolloutConfigProperties,
      maximumPerMinute: s.optional(s.int().check(s.gte(1))),
      exponentialRate: s.optional(s.lazy(() => exponentialRateSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
