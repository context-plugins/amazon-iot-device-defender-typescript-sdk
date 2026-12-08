import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { abortConfigInternalSchema, abortConfigSchema, type AbortConfig } from "./abort-config.js";
import {
  jobExecutionsRetryConfigDescribeJobTemplateResponseInternalSchema,
  jobExecutionsRetryConfigDescribeJobTemplateResponseSchema,
  type JobExecutionsRetryConfigDescribeJobTemplateResponse,
} from "./job-executions-retry-config-describe-job-template-response.js";
import {
  jobExecutionsRolloutConfigInternalSchema,
  jobExecutionsRolloutConfigSchema,
  type JobExecutionsRolloutConfig,
} from "./job-executions-rollout-config.js";
import {
  maintenanceWindowInternalSchema,
  maintenanceWindowSchema,
  type MaintenanceWindow,
} from "./maintenance-window.js";
import {
  presignedUrlConfigInternalSchema,
  presignedUrlConfigSchema,
  type PresignedUrlConfig,
} from "./presigned-url-config.js";
import { timeoutConfigSchema, type TimeoutConfig } from "./timeout-config.js";

export type DescribeJobTemplateResponse = {
  jobTemplateArn?: string;
  jobTemplateId?: string;
  description?: string;
  documentSource?: string;
  document?: string;
  createdAt?: Date;
  /** Configuration for pre-signed S3 URLs. */
  presignedUrlConfig?: PresignedUrlConfig;
  /** Allows you to create a staged rollout of a job. */
  jobExecutionsRolloutConfig?: JobExecutionsRolloutConfig;
  /** The criteria that determine when and how a job abort takes place. */
  abortConfig?: AbortConfig;
  /**
   * Specifies the amount of time each device has to finish its execution of the job. A timer is
   * started when the job execution status is set to <code>IN_PROGRESS</code>. If the job execution
   * status is not set to another terminal state before the timer expires, it will be automatically
   * set to <code>TIMED_OUT</code>.
   */
  timeoutConfig?: TimeoutConfig;
  jobExecutionsRetryConfig?: JobExecutionsRetryConfigDescribeJobTemplateResponse;
  maintenanceWindows?: MaintenanceWindow[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const describeJobTemplateResponseProperties: s.Shape<DescribeJobTemplateResponse> = {
  jobTemplateArn: s.optional(s.string()),
  jobTemplateId: s.optional(s.string()),
  description: s.optional(s.string()),
  documentSource: s.optional(s.string()),
  document: s.optional(s.string()),
  createdAt: s.optional(s.dateTime()),
  presignedUrlConfig: s.optional(s.lazy(() => presignedUrlConfigInternalSchema)),
  jobExecutionsRolloutConfig: s.optional(s.lazy(() => jobExecutionsRolloutConfigInternalSchema)),
  abortConfig: s.optional(s.lazy(() => abortConfigInternalSchema)),
  timeoutConfig: s.optional(s.lazy(() => timeoutConfigSchema)),
  jobExecutionsRetryConfig: s.optional(
    s.lazy(() => jobExecutionsRetryConfigDescribeJobTemplateResponseInternalSchema),
  ),
  maintenanceWindows: s.optional(s.array(s.lazy(() => maintenanceWindowInternalSchema))),
};

export const describeJobTemplateResponseInternalSchema: Schema<DescribeJobTemplateResponse> =
  s.object<DescribeJobTemplateResponse>(describeJobTemplateResponseProperties, {
    additionalProperties: s.json(),
  });

export const describeJobTemplateResponseSchema: Schema<DescribeJobTemplateResponse> = s.lazySchema(() =>
  s.object<DescribeJobTemplateResponse>(
    {
      ...describeJobTemplateResponseProperties,
      jobTemplateArn: s.optional(
        s.string().check(s.minLength(1), s.maxLength(1600), s.pattern("^arn:[!-~]+$")),
      ),
      jobTemplateId: s.optional(
        s.string().check(s.minLength(1), s.maxLength(64), s.pattern("[a-zA-Z0-9_-]+")),
      ),
      description: s.optional(s.string().check(s.maxLength(2028), s.pattern("[^\\p{C}]+"))),
      documentSource: s.optional(s.string().check(s.minLength(1), s.maxLength(1350))),
      document: s.optional(s.string().check(s.maxLength(32768))),
      presignedUrlConfig: s.optional(s.lazy(() => presignedUrlConfigSchema)),
      jobExecutionsRolloutConfig: s.optional(s.lazy(() => jobExecutionsRolloutConfigSchema)),
      abortConfig: s.optional(s.lazy(() => abortConfigSchema)),
      jobExecutionsRetryConfig: s.optional(
        s.lazy(() => jobExecutionsRetryConfigDescribeJobTemplateResponseSchema),
      ),
      maintenanceWindows: s.optional(s.array(s.lazy(() => maintenanceWindowSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
