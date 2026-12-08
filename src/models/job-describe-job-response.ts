import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  abortConfigJobInternalSchema,
  abortConfigJobSchema,
  type AbortConfigJob,
} from "./abort-config-job.js";
import {
  documentParametersInternalSchema,
  documentParametersSchema,
  type DocumentParameters,
} from "./document-parameters.js";
import {
  jobExecutionsRetryConfigJobInternalSchema,
  jobExecutionsRetryConfigJobSchema,
  type JobExecutionsRetryConfigJob,
} from "./job-executions-retry-config-job.js";
import {
  jobExecutionsRolloutConfigJobInternalSchema,
  jobExecutionsRolloutConfigJobSchema,
  type JobExecutionsRolloutConfigJob,
} from "./job-executions-rollout-config-job.js";
import { jobProcessDetailsJobSchema, type JobProcessDetailsJob } from "./job-process-details-job.js";
import { jobStatusJobSchema, type JobStatusJob } from "./job-status-job.js";
import {
  presignedUrlConfigJobInternalSchema,
  presignedUrlConfigJobSchema,
  type PresignedUrlConfigJob,
} from "./presigned-url-config-job.js";
import {
  scheduledJobRolloutInternalSchema,
  scheduledJobRolloutSchema,
  type ScheduledJobRollout,
} from "./scheduled-job-rollout.js";
import {
  schedulingConfigJobInternalSchema,
  schedulingConfigJobSchema,
  type SchedulingConfigJob,
} from "./scheduling-config-job.js";
import { targetSelectionJobSchema, type TargetSelectionJob } from "./target-selection-job.js";
import { timeoutConfigJobSchema, type TimeoutConfigJob } from "./timeout-config-job.js";

export type JobDescribeJobResponse = {
  jobArn?: string;
  jobId?: string;
  targetSelection?: TargetSelectionJob;
  status?: JobStatusJob;
  forceCanceled?: boolean;
  reasonCode?: string;
  comment?: string;
  targets?: string[];
  description?: string;
  presignedUrlConfig?: PresignedUrlConfigJob;
  jobExecutionsRolloutConfig?: JobExecutionsRolloutConfigJob;
  abortConfig?: AbortConfigJob;
  createdAt?: Date;
  lastUpdatedAt?: Date;
  completedAt?: Date;
  jobProcessDetails?: JobProcessDetailsJob;
  timeoutConfig?: TimeoutConfigJob;
  namespaceId?: string;
  jobTemplateArn?: string;
  jobExecutionsRetryConfig?: JobExecutionsRetryConfigJob;
  documentParameters?: DocumentParameters;
  isConcurrent?: boolean;
  schedulingConfig?: SchedulingConfigJob;
  scheduledJobRollouts?: ScheduledJobRollout[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const jobDescribeJobResponseProperties: s.Shape<JobDescribeJobResponse> = {
  jobArn: s.optional(s.string()),
  jobId: s.optional(s.string()),
  targetSelection: s.optional(s.lazy(() => targetSelectionJobSchema)),
  status: s.optional(s.lazy(() => jobStatusJobSchema)),
  forceCanceled: s.optional(s.boolean()),
  reasonCode: s.optional(s.string()),
  comment: s.optional(s.string()),
  targets: s.optional(s.array(s.string())),
  description: s.optional(s.string()),
  presignedUrlConfig: s.optional(s.lazy(() => presignedUrlConfigJobInternalSchema)),
  jobExecutionsRolloutConfig: s.optional(s.lazy(() => jobExecutionsRolloutConfigJobInternalSchema)),
  abortConfig: s.optional(s.lazy(() => abortConfigJobInternalSchema)),
  createdAt: s.optional(s.dateTime()),
  lastUpdatedAt: s.optional(s.dateTime()),
  completedAt: s.optional(s.dateTime()),
  jobProcessDetails: s.optional(s.lazy(() => jobProcessDetailsJobSchema)),
  timeoutConfig: s.optional(s.lazy(() => timeoutConfigJobSchema)),
  namespaceId: s.optional(s.string()),
  jobTemplateArn: s.optional(s.string()),
  jobExecutionsRetryConfig: s.optional(s.lazy(() => jobExecutionsRetryConfigJobInternalSchema)),
  documentParameters: s.optional(s.lazy(() => documentParametersInternalSchema)),
  isConcurrent: s.optional(s.boolean()),
  schedulingConfig: s.optional(s.lazy(() => schedulingConfigJobInternalSchema)),
  scheduledJobRollouts: s.optional(s.array(s.lazy(() => scheduledJobRolloutInternalSchema))),
};

export const jobDescribeJobResponseInternalSchema: Schema<JobDescribeJobResponse> =
  s.object<JobDescribeJobResponse>(jobDescribeJobResponseProperties, { additionalProperties: s.json() });

export const jobDescribeJobResponseSchema: Schema<JobDescribeJobResponse> = s.lazySchema(() =>
  s.object<JobDescribeJobResponse>(
    {
      ...jobDescribeJobResponseProperties,
      jobId: s.optional(s.string().check(s.minLength(1), s.maxLength(64), s.pattern("[a-zA-Z0-9_-]+"))),
      reasonCode: s.optional(s.string().check(s.maxLength(128), s.pattern("[\\p{Upper}\\p{Digit}_]+"))),
      comment: s.optional(s.string().check(s.maxLength(2028), s.pattern("[^\\p{C}]+"))),
      targets: s.optional(s.array(s.string().check(s.maxLength(2048))).check(s.minLength(1))),
      description: s.optional(s.string().check(s.maxLength(2028), s.pattern("[^\\p{C}]+"))),
      presignedUrlConfig: s.optional(s.lazy(() => presignedUrlConfigJobSchema)),
      jobExecutionsRolloutConfig: s.optional(s.lazy(() => jobExecutionsRolloutConfigJobSchema)),
      abortConfig: s.optional(s.lazy(() => abortConfigJobSchema)),
      namespaceId: s.optional(s.string().check(s.pattern("[a-zA-Z0-9_-]+"))),
      jobTemplateArn: s.optional(
        s.string().check(s.minLength(1), s.maxLength(1600), s.pattern("^arn:[!-~]+$")),
      ),
      jobExecutionsRetryConfig: s.optional(s.lazy(() => jobExecutionsRetryConfigJobSchema)),
      documentParameters: s.optional(s.lazy(() => documentParametersSchema)),
      schedulingConfig: s.optional(s.lazy(() => schedulingConfigJobSchema)),
      scheduledJobRollouts: s.optional(s.array(s.lazy(() => scheduledJobRolloutSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
