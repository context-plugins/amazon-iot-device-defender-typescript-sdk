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
import {
  schedulingConfigInternalSchema,
  schedulingConfigSchema,
  type SchedulingConfig,
} from "./scheduling-config.js";
import { tagInternalSchema, tagSchema, type Tag } from "./tag.js";
import {
  targetSelectionVariantWqgwhaSchema,
  type TargetSelectionVariantWqgwha,
} from "./target-selection-variant-wqgwha.js";
import { timeoutConfigSchema, type TimeoutConfig } from "./timeout-config.js";

export type JobsRequest = {
  /** A list of things and thing groups to which the job should be sent. */
  targets: string[];
  /**
   * <p>An S3 link to the job document. Required if you don't specify a value for
   * <code>document</code>.</p> <note> <p>If the job document resides in an S3 bucket, you must use
   * a placeholder link when specifying the document.</p> <p>The placeholder link is of the
   * following form:</p> <p>
   * <code>${aws:iot:s3-presigned-url:https://s3.amazonaws.com/<i>bucket</i>/<i>key</i>}</code> </p>
   * <p>where <i>bucket</i> is your bucket name and <i>key</i> is the object in the bucket to which
   * you are linking.</p> </note>
   */
  documentSource?: string;
  /** The job document. Required if you don't specify a value for <code>documentSource</code>. */
  document?: string;
  /** A short text description of the job. */
  description?: string;
  /** Configuration for pre-signed S3 URLs. */
  presignedUrlConfig?: PresignedUrlConfig;
  /**
   * <p>Specifies whether the job will continue to run (CONTINUOUS), or will be complete after all
   * those things specified as targets have completed the job (SNAPSHOT). If continuous, the job may
   * also be run on a thing when a change is detected in a target. For example, a job will run on a
   * thing when the thing is added to a target group, even after the job was completed by all things
   * originally in the group.</p> <note> <p>We recommend that you use continuous jobs instead of
   * snapshot jobs for dynamic thing group targets. By using continuous jobs, devices that join the
   * group receive the job execution even after the job has been created.</p> </note>
   */
  targetSelection?: TargetSelectionVariantWqgwha;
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
  /** Metadata which can be used to manage the job. */
  tags?: Tag[];
  /**
   * <p>The namespace used to indicate that a job is a customer-managed job.</p> <p>When you specify
   * a value for this parameter, Amazon Web Services IoT Core sends jobs notifications to MQTT
   * topics that contain the value in the following format.</p> <p>
   * <code>$aws/things/<i>THING_NAME</i>/jobs/<i>JOB_ID</i>/notify-namespace-<i>NAMESPACE_ID</i>/</code>
   * </p> <note> <p>The <code>namespaceId</code> feature is in public preview.</p> </note>
   */
  namespaceId?: string;
  /** The ARN of the job template used to create the job. */
  jobTemplateArn?: string;
  /**
   * The configuration that determines how many retries are allowed for each failure type for a job.
   */
  jobExecutionsRetryConfig?: JobExecutionsRetryConfigJobsRequest;
  /**
   * <p>Parameters of an Amazon Web Services managed template that you can specify to create the job
   * document.</p> <note> <p> <code>documentParameters</code> can only be used when creating jobs
   * from Amazon Web Services managed templates. This parameter can't be used with custom job
   * templates or to create jobs from them.</p> </note>
   */
  documentParameters?: Record<string, string>;
  /**
   * Specifies the date and time that a job will begin the rollout of the job document to all
   * devices in the target group. Additionally, you can specify the end behavior for each job
   * execution when it reaches the scheduled end time.
   */
  schedulingConfig?: SchedulingConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const jobsRequestProperties: s.Shape<JobsRequest> = {
  targets: s.array(s.string()),
  documentSource: s.optional(s.string()),
  document: s.optional(s.string()),
  description: s.optional(s.string()),
  presignedUrlConfig: s.optional(s.lazy(() => presignedUrlConfigInternalSchema)),
  targetSelection: s.optional(s.lazy(() => targetSelectionVariantWqgwhaSchema)),
  jobExecutionsRolloutConfig: s.optional(s.lazy(() => jobExecutionsRolloutConfigInternalSchema)),
  abortConfig: s.optional(s.lazy(() => abortConfigJobsRequestInternalSchema)),
  timeoutConfig: s.optional(s.lazy(() => timeoutConfigSchema)),
  tags: s.optional(s.array(s.lazy(() => tagInternalSchema))),
  namespaceId: s.optional(s.string()),
  jobTemplateArn: s.optional(s.string()),
  jobExecutionsRetryConfig: s.optional(s.lazy(() => jobExecutionsRetryConfigJobsRequestInternalSchema)),
  documentParameters: s.optional(s.record(s.string(), s.string())),
  schedulingConfig: s.optional(s.lazy(() => schedulingConfigInternalSchema)),
};

export const jobsRequestInternalSchema: Schema<JobsRequest> = s.object<JobsRequest>(jobsRequestProperties, {
  additionalProperties: s.json(),
});

export const jobsRequestSchema: Schema<JobsRequest> = s.lazySchema(() =>
  s.object<JobsRequest>(
    {
      ...jobsRequestProperties,
      targets: s.array(s.string().check(s.maxLength(2048))).check(s.minLength(1)),
      documentSource: s.optional(s.string().check(s.minLength(1), s.maxLength(1350))),
      document: s.optional(s.string().check(s.maxLength(32768))),
      description: s.optional(s.string().check(s.maxLength(2028), s.pattern("[^\\p{C}]+"))),
      presignedUrlConfig: s.optional(s.lazy(() => presignedUrlConfigSchema)),
      jobExecutionsRolloutConfig: s.optional(s.lazy(() => jobExecutionsRolloutConfigSchema)),
      abortConfig: s.optional(s.lazy(() => abortConfigJobsRequestSchema)),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      namespaceId: s.optional(s.string().check(s.pattern("[a-zA-Z0-9_-]+"))),
      jobTemplateArn: s.optional(
        s.string().check(s.minLength(1), s.maxLength(1600), s.pattern("^arn:[!-~]+$")),
      ),
      jobExecutionsRetryConfig: s.optional(s.lazy(() => jobExecutionsRetryConfigJobsRequestSchema)),
      documentParameters: s.optional(
        s.record(s.string(), s.string().check(s.minLength(1), s.maxLength(512), s.pattern("[^\\p{C}]+"))),
      ),
      schedulingConfig: s.optional(s.lazy(() => schedulingConfigSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
