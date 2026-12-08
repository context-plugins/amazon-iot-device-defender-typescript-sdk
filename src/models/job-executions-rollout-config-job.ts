import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  exponentialRateInternalSchema,
  exponentialRateSchema,
  type ExponentialRate,
} from "./exponential-rate.js";

export type JobExecutionsRolloutConfigJob = {
  maximumPerMinute?: number;
  exponentialRate?: ExponentialRate;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const jobExecutionsRolloutConfigJobProperties: s.Shape<JobExecutionsRolloutConfigJob> = {
  maximumPerMinute: s.optional(s.int()),
  exponentialRate: s.optional(s.lazy(() => exponentialRateInternalSchema)),
};

export const jobExecutionsRolloutConfigJobInternalSchema: Schema<JobExecutionsRolloutConfigJob> =
  s.object<JobExecutionsRolloutConfigJob>(jobExecutionsRolloutConfigJobProperties, {
    additionalProperties: s.json(),
  });

export const jobExecutionsRolloutConfigJobSchema: Schema<JobExecutionsRolloutConfigJob> = s.lazySchema(() =>
  s.object<JobExecutionsRolloutConfigJob>(
    {
      ...jobExecutionsRolloutConfigJobProperties,
      maximumPerMinute: s.optional(s.int().check(s.gte(1))),
      exponentialRate: s.optional(s.lazy(() => exponentialRateSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
