import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  abortConfigJobsRequestInternalSchema,
  abortConfigJobsRequestSchema,
  type AbortConfigJobsRequest,
} from "./abort-config-jobs-request.js";
import {
  jobExecutionsRetryConfigJobsRequestInternalSchema,
  jobExecutionsRetryConfigJobsRequestSchema,
  type JobExecutionsRetryConfigJobsRequest,
} from "./job-executions-retry-config-jobs-request.js";
import {
  jobExecutionsRolloutConfigInternalSchema,
  jobExecutionsRolloutConfigSchema,
  type JobExecutionsRolloutConfig,
} from "./job-executions-rollout-config.js";
import {
  presignedUrlConfigInternalSchema,
  presignedUrlConfigSchema,
  type PresignedUrlConfig,
} from "./presigned-url-config.js";
import { timeoutConfigSchema, type TimeoutConfig } from "./timeout-config.js";

export type JobsRequestUpdateJob = {
  /** A short text description of the job. */
  description?: string;
  /** Configuration for pre-signed S3 URLs. */
  presignedUrlConfig?: PresignedUrlConfig;
  /** Allows you to create a staged rollout of a job. */
  jobExecutionsRolloutConfig?: JobExecutionsRolloutConfig;
  /** The criteria that determine when and how a job abort takes place. */
  abortConfig?: AbortConfigJobsRequest;
  /**
   * Specifies the amount of time each device has to finish its execution of the job. A timer is
   * started when the job execution status is set to <code>IN_PROGRESS</code>. If the job execution
   * status is not set to another terminal state before the timer expires, it will be automatically
   * set to <code>TIMED_OUT</code>.
   */
  timeoutConfig?: TimeoutConfig;
  /**
   * The configuration that determines how many retries are allowed for each failure type for a job.
   */
  jobExecutionsRetryConfig?: JobExecutionsRetryConfigJobsRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const jobsRequestUpdateJobProperties: s.Shape<JobsRequestUpdateJob> = {
  description: s.optional(s.string()),
  presignedUrlConfig: s.optional(s.lazy(() => presignedUrlConfigInternalSchema)),
  jobExecutionsRolloutConfig: s.optional(s.lazy(() => jobExecutionsRolloutConfigInternalSchema)),
  abortConfig: s.optional(s.lazy(() => abortConfigJobsRequestInternalSchema)),
  timeoutConfig: s.optional(s.lazy(() => timeoutConfigSchema)),
  jobExecutionsRetryConfig: s.optional(s.lazy(() => jobExecutionsRetryConfigJobsRequestInternalSchema)),
};

export const jobsRequestUpdateJobInternalSchema: Schema<JobsRequestUpdateJob> =
  s.object<JobsRequestUpdateJob>(jobsRequestUpdateJobProperties, { additionalProperties: s.json() });

export const jobsRequestUpdateJobSchema: Schema<JobsRequestUpdateJob> = s.lazySchema(() =>
  s.object<JobsRequestUpdateJob>(
    {
      ...jobsRequestUpdateJobProperties,
      description: s.optional(s.string().check(s.maxLength(2028), s.pattern("[^\\p{C}]+"))),
      presignedUrlConfig: s.optional(s.lazy(() => presignedUrlConfigSchema)),
      jobExecutionsRolloutConfig: s.optional(s.lazy(() => jobExecutionsRolloutConfigSchema)),
      abortConfig: s.optional(s.lazy(() => abortConfigJobsRequestSchema)),
      jobExecutionsRetryConfig: s.optional(s.lazy(() => jobExecutionsRetryConfigJobsRequestSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
