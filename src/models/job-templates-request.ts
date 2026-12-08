import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  abortConfigJobTemplatesRequestInternalSchema,
  abortConfigJobTemplatesRequestSchema,
  type AbortConfigJobTemplatesRequest,
} from "./abort-config-job-templates-request.js";
import {
  jobExecutionsRetryConfigJobTemplatesRequestInternalSchema,
  jobExecutionsRetryConfigJobTemplatesRequestSchema,
  type JobExecutionsRetryConfigJobTemplatesRequest,
} from "./job-executions-retry-config-job-templates-request.js";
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
import { tagInternalSchema, tagSchema, type Tag } from "./tag.js";
import { timeoutConfigSchema, type TimeoutConfig } from "./timeout-config.js";

export type JobTemplatesRequest = {
  /** The ARN of the job to use as the basis for the job template. */
  jobArn?: string;
  /**
   * <p>An S3 link to the job document to use in the template. Required if you don't specify a value
   * for <code>document</code>.</p> <note> <p>If the job document resides in an S3 bucket, you must
   * use a placeholder link when specifying the document.</p> <p>The placeholder link is of the
   * following form:</p> <p>
   * <code>${aws:iot:s3-presigned-url:https://s3.amazonaws.com/<i>bucket</i>/<i>key</i>}</code> </p>
   * <p>where <i>bucket</i> is your bucket name and <i>key</i> is the object in the bucket to which
   * you are linking.</p> </note>
   */
  documentSource?: string;
  /** The job document. Required if you don't specify a value for <code>documentSource</code>. */
  document?: string;
  /** A description of the job document. */
  description: string;
  /** Configuration for pre-signed S3 URLs. */
  presignedUrlConfig?: PresignedUrlConfig;
  /** Allows you to create a staged rollout of a job. */
  jobExecutionsRolloutConfig?: JobExecutionsRolloutConfig;
  /** The criteria that determine when and how a job abort takes place. */
  abortConfig?: AbortConfigJobTemplatesRequest;
  /**
   * Specifies the amount of time each device has to finish its execution of the job. A timer is
   * started when the job execution status is set to <code>IN_PROGRESS</code>. If the job execution
   * status is not set to another terminal state before the timer expires, it will be automatically
   * set to <code>TIMED_OUT</code>.
   */
  timeoutConfig?: TimeoutConfig;
  /** Metadata that can be used to manage the job template. */
  tags?: Tag[];
  /**
   * The configuration that determines how many retries are allowed for each failure type for a job.
   */
  jobExecutionsRetryConfig?: JobExecutionsRetryConfigJobTemplatesRequest;
  /**
   * Allows you to configure an optional maintenance window for the rollout of a job document to all
   * devices in the target group for a job.
   */
  maintenanceWindows?: MaintenanceWindow[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const jobTemplatesRequestProperties: s.Shape<JobTemplatesRequest> = {
  jobArn: s.optional(s.string()),
  documentSource: s.optional(s.string()),
  document: s.optional(s.string()),
  description: s.string(),
  presignedUrlConfig: s.optional(s.lazy(() => presignedUrlConfigInternalSchema)),
  jobExecutionsRolloutConfig: s.optional(s.lazy(() => jobExecutionsRolloutConfigInternalSchema)),
  abortConfig: s.optional(s.lazy(() => abortConfigJobTemplatesRequestInternalSchema)),
  timeoutConfig: s.optional(s.lazy(() => timeoutConfigSchema)),
  tags: s.optional(s.array(s.lazy(() => tagInternalSchema))),
  jobExecutionsRetryConfig: s.optional(
    s.lazy(() => jobExecutionsRetryConfigJobTemplatesRequestInternalSchema),
  ),
  maintenanceWindows: s.optional(s.array(s.lazy(() => maintenanceWindowInternalSchema))),
};

export const jobTemplatesRequestInternalSchema: Schema<JobTemplatesRequest> = s.object<JobTemplatesRequest>(
  jobTemplatesRequestProperties,
  { additionalProperties: s.json() },
);

export const jobTemplatesRequestSchema: Schema<JobTemplatesRequest> = s.lazySchema(() =>
  s.object<JobTemplatesRequest>(
    {
      ...jobTemplatesRequestProperties,
      documentSource: s.optional(s.string().check(s.minLength(1), s.maxLength(1350))),
      document: s.optional(s.string().check(s.maxLength(32768))),
      description: s.string().check(s.maxLength(2028), s.pattern("[^\\p{C}]+")),
      presignedUrlConfig: s.optional(s.lazy(() => presignedUrlConfigSchema)),
      jobExecutionsRolloutConfig: s.optional(s.lazy(() => jobExecutionsRolloutConfigSchema)),
      abortConfig: s.optional(s.lazy(() => abortConfigJobTemplatesRequestSchema)),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      jobExecutionsRetryConfig: s.optional(s.lazy(() => jobExecutionsRetryConfigJobTemplatesRequestSchema)),
      maintenanceWindows: s.optional(s.array(s.lazy(() => maintenanceWindowSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
