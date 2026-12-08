import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  associateTargetsWithJobResponseInternalSchema,
  type AssociateTargetsWithJobResponse,
} from "../models/associate-targets-with-job-response.js";
import { cancelJobResponseInternalSchema, type CancelJobResponse } from "../models/cancel-job-response.js";
import { createJobResponseInternalSchema, type CreateJobResponse } from "../models/create-job-response.js";
import {
  describeJobResponseInternalSchema,
  type DescribeJobResponse,
} from "../models/describe-job-response.js";
import {
  getJobDocumentResponseInternalSchema,
  type GetJobDocumentResponse,
} from "../models/get-job-document-response.js";
import { jobExecutionStatusSchema, type JobExecutionStatus } from "../models/job-execution-status.js";
import { jobStatusSchema, type JobStatus } from "../models/job-status.js";
import {
  jobsCancelRequestInternalSchema,
  jobsCancelRequestSchema,
  type JobsCancelRequest,
} from "../models/jobs-cancel-request.js";
import {
  jobsRequestUpdateJobInternalSchema,
  jobsRequestUpdateJobSchema,
  type JobsRequestUpdateJob,
} from "../models/jobs-request-update-job.js";
import { jobsRequestInternalSchema, jobsRequestSchema, type JobsRequest } from "../models/jobs-request.js";
import {
  jobsTargetsRequestInternalSchema,
  jobsTargetsRequestSchema,
  type JobsTargetsRequest,
} from "../models/jobs-targets-request.js";
import {
  listJobExecutionsForJobResponseSchema,
  type ListJobExecutionsForJobResponse,
} from "../models/list-job-executions-for-job-response.js";
import { listJobsResponseInternalSchema, type ListJobsResponse } from "../models/list-jobs-response.js";
import { targetSelectionSchema, type TargetSelection } from "../models/target-selection.js";
import type { Servers } from "../servers.js";

export class Jobs {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Amazon IoT Device Defender Associate Targets with Job
   *
   * @remarks
   * Associates a group with a continuous job. The following criteria must be met:
   *
   * The job must have been created with the targetSelection field set to "CONTINUOUS".
   *
   * The job status must currently be "IN_PROGRESS".
   *
   * The total number of targets associated with a job must not exceed 100.
   *
   * Requires permission to access the AssociateTargetsWithJob action.
   *
   * @returns Success
   *
   * @throws {@link Jobs.AssociateTargetsWithJobError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  associateTargetsWithJob(
    request: Jobs.AssociateTargetsWithJobRequest,
    options?: RequestOptions,
  ): ApiPromise<AssociateTargetsWithJobResponse, Jobs.AssociateTargetsWithJobError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/jobs/{jobId}/targets"),
        auth: this.#auth.hmac,
        pathParams: [{ name: "jobId", value: request.jobId, schema: s.string() }],
        query: [{ name: "namespaceId", value: request.namespaceId, schema: s.optional(s.string()) }],
        headers: [
          { name: "X-Amz-Content-Sha256", value: request.xAmzContentSha256, schema: s.optional(s.string()) },
          { name: "X-Amz-Date", value: request.xAmzDate, schema: s.optional(s.string()) },
          { name: "X-Amz-Algorithm", value: request.xAmzAlgorithm, schema: s.optional(s.string()) },
          { name: "X-Amz-Credential", value: request.xAmzCredential, schema: s.optional(s.string()) },
          { name: "X-Amz-Security-Token", value: request.xAmzSecurityToken, schema: s.optional(s.string()) },
          { name: "X-Amz-Signature", value: request.xAmzSignature, schema: s.optional(s.string()) },
          { name: "X-Amz-SignedHeaders", value: request.xAmzSignedHeaders, schema: s.optional(s.string()) },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "json", value: request.body, schema: jobsTargetsRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: associateTargetsWithJobResponseInternalSchema },
        errorFactory: Jobs.AssociateTargetsWithJobError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Cancel Job
   *
   * @remarks
   * Cancels a job.
   *
   * Requires permission to access the CancelJob action.
   *
   * @returns Success
   *
   * @throws {@link Jobs.CancelJobError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  cancelJob(
    request: Jobs.CancelJobRequest,
    options?: RequestOptions,
  ): ApiPromise<CancelJobResponse, Jobs.CancelJobError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/jobs/{jobId}/cancel"),
        auth: this.#auth.hmac,
        pathParams: [{ name: "jobId", value: request.jobId, schema: s.string() }],
        query: [{ name: "force", value: request.force, schema: s.optional(s.boolean()) }],
        headers: [
          { name: "X-Amz-Content-Sha256", value: request.xAmzContentSha256, schema: s.optional(s.string()) },
          { name: "X-Amz-Date", value: request.xAmzDate, schema: s.optional(s.string()) },
          { name: "X-Amz-Algorithm", value: request.xAmzAlgorithm, schema: s.optional(s.string()) },
          { name: "X-Amz-Credential", value: request.xAmzCredential, schema: s.optional(s.string()) },
          { name: "X-Amz-Security-Token", value: request.xAmzSecurityToken, schema: s.optional(s.string()) },
          { name: "X-Amz-Signature", value: request.xAmzSignature, schema: s.optional(s.string()) },
          { name: "X-Amz-SignedHeaders", value: request.xAmzSignedHeaders, schema: s.optional(s.string()) },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "json", value: request.body, schema: jobsCancelRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: cancelJobResponseInternalSchema },
        errorFactory: Jobs.CancelJobError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Create Job
   *
   * @remarks
   * Creates a job.
   *
   * Requires permission to access the CreateJob action.
   *
   * @returns Success
   *
   * @throws {@link Jobs.CreateJobError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createJob(
    request: Jobs.CreateJobRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateJobResponse, Jobs.CreateJobError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/jobs/{jobId}"),
        auth: this.#auth.hmac,
        pathParams: [{ name: "jobId", value: request.jobId, schema: s.string() }],
        query: [],
        headers: [
          { name: "X-Amz-Content-Sha256", value: request.xAmzContentSha256, schema: s.optional(s.string()) },
          { name: "X-Amz-Date", value: request.xAmzDate, schema: s.optional(s.string()) },
          { name: "X-Amz-Algorithm", value: request.xAmzAlgorithm, schema: s.optional(s.string()) },
          { name: "X-Amz-Credential", value: request.xAmzCredential, schema: s.optional(s.string()) },
          { name: "X-Amz-Security-Token", value: request.xAmzSecurityToken, schema: s.optional(s.string()) },
          { name: "X-Amz-Signature", value: request.xAmzSignature, schema: s.optional(s.string()) },
          { name: "X-Amz-SignedHeaders", value: request.xAmzSignedHeaders, schema: s.optional(s.string()) },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "json", value: request.body, schema: jobsRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: createJobResponseInternalSchema },
        errorFactory: Jobs.CreateJobError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Delete Job
   *
   * @remarks
   * Deletes a job and its related job executions.
   *
   * Deleting a job may take time, depending on the number of job executions created for the job and
   * various other factors. While the job is being deleted, the status of the job will be shown as
   * "DELETION_IN_PROGRESS". Attempting to delete or cancel a job whose status is already
   * "DELETION_IN_PROGRESS" will result in an error.
   *
   * Only 10 jobs may have status "DELETION_IN_PROGRESS" at the same time, or a
   * LimitExceededException will occur.
   *
   * Requires permission to access the DeleteJob action.
   *
   * @returns Success
   *
   * @throws {@link Jobs.DeleteJobError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteJob(
    request: Jobs.DeleteJobRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Jobs.DeleteJobError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/jobs/{jobId}"),
        auth: this.#auth.hmac,
        pathParams: [{ name: "jobId", value: request.jobId, schema: s.string() }],
        query: [
          { name: "force", value: request.force, schema: s.optional(s.boolean()) },
          { name: "namespaceId", value: request.namespaceId, schema: s.optional(s.string()) },
        ],
        headers: [
          { name: "X-Amz-Content-Sha256", value: request.xAmzContentSha256, schema: s.optional(s.string()) },
          { name: "X-Amz-Date", value: request.xAmzDate, schema: s.optional(s.string()) },
          { name: "X-Amz-Algorithm", value: request.xAmzAlgorithm, schema: s.optional(s.string()) },
          { name: "X-Amz-Credential", value: request.xAmzCredential, schema: s.optional(s.string()) },
          { name: "X-Amz-Security-Token", value: request.xAmzSecurityToken, schema: s.optional(s.string()) },
          { name: "X-Amz-Signature", value: request.xAmzSignature, schema: s.optional(s.string()) },
          { name: "X-Amz-SignedHeaders", value: request.xAmzSignedHeaders, schema: s.optional(s.string()) },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Jobs.DeleteJobError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Describe Job
   *
   * @remarks
   * Describes a job.
   *
   * Requires permission to access the DescribeJob action.
   *
   * @returns Success
   *
   * @throws {@link Jobs.DescribeJobError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeJob(
    request: Jobs.DescribeJobRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeJobResponse, Jobs.DescribeJobError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/jobs/{jobId}"),
        auth: this.#auth.hmac,
        pathParams: [{ name: "jobId", value: request.jobId, schema: s.string() }],
        query: [],
        headers: [
          { name: "X-Amz-Content-Sha256", value: request.xAmzContentSha256, schema: s.optional(s.string()) },
          { name: "X-Amz-Date", value: request.xAmzDate, schema: s.optional(s.string()) },
          { name: "X-Amz-Algorithm", value: request.xAmzAlgorithm, schema: s.optional(s.string()) },
          { name: "X-Amz-Credential", value: request.xAmzCredential, schema: s.optional(s.string()) },
          { name: "X-Amz-Security-Token", value: request.xAmzSecurityToken, schema: s.optional(s.string()) },
          { name: "X-Amz-Signature", value: request.xAmzSignature, schema: s.optional(s.string()) },
          { name: "X-Amz-SignedHeaders", value: request.xAmzSignedHeaders, schema: s.optional(s.string()) },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeJobResponseInternalSchema },
        errorFactory: Jobs.DescribeJobError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Get Job Document
   *
   * @remarks
   * Gets a job document.
   *
   * Requires permission to access the GetJobDocument action.
   *
   * @returns Success
   *
   * @throws {@link Jobs.GetJobDocumentError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getJobDocument(
    request: Jobs.GetJobDocumentRequest,
    options?: RequestOptions,
  ): ApiPromise<GetJobDocumentResponse, Jobs.GetJobDocumentError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/jobs/{jobId}/job-document"),
        auth: this.#auth.hmac,
        pathParams: [{ name: "jobId", value: request.jobId, schema: s.string() }],
        query: [],
        headers: [
          { name: "X-Amz-Content-Sha256", value: request.xAmzContentSha256, schema: s.optional(s.string()) },
          { name: "X-Amz-Date", value: request.xAmzDate, schema: s.optional(s.string()) },
          { name: "X-Amz-Algorithm", value: request.xAmzAlgorithm, schema: s.optional(s.string()) },
          { name: "X-Amz-Credential", value: request.xAmzCredential, schema: s.optional(s.string()) },
          { name: "X-Amz-Security-Token", value: request.xAmzSecurityToken, schema: s.optional(s.string()) },
          { name: "X-Amz-Signature", value: request.xAmzSignature, schema: s.optional(s.string()) },
          { name: "X-Amz-SignedHeaders", value: request.xAmzSignedHeaders, schema: s.optional(s.string()) },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getJobDocumentResponseInternalSchema },
        errorFactory: Jobs.GetJobDocumentError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender List Job Executions for Job
   *
   * @remarks
   * Lists the job executions for a job.
   *
   * Requires permission to access the ListJobExecutionsForJob action.
   *
   * @returns Success
   *
   * @throws {@link Jobs.ListJobExecutionsForJobError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listJobExecutionsForJob(
    request: Jobs.ListJobExecutionsForJobRequest,
    options?: RequestOptions,
  ): ApiPromise<ListJobExecutionsForJobResponse, Jobs.ListJobExecutionsForJobError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/jobs/{jobId}/things"),
        auth: this.#auth.hmac,
        pathParams: [{ name: "jobId", value: request.jobId, schema: s.string() }],
        query: [
          {
            name: "status",
            value: request.status,
            schema: s.optional(s.lazy(() => jobExecutionStatusSchema)),
          },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [
          { name: "X-Amz-Content-Sha256", value: request.xAmzContentSha256, schema: s.optional(s.string()) },
          { name: "X-Amz-Date", value: request.xAmzDate, schema: s.optional(s.string()) },
          { name: "X-Amz-Algorithm", value: request.xAmzAlgorithm, schema: s.optional(s.string()) },
          { name: "X-Amz-Credential", value: request.xAmzCredential, schema: s.optional(s.string()) },
          { name: "X-Amz-Security-Token", value: request.xAmzSecurityToken, schema: s.optional(s.string()) },
          { name: "X-Amz-Signature", value: request.xAmzSignature, schema: s.optional(s.string()) },
          { name: "X-Amz-SignedHeaders", value: request.xAmzSignedHeaders, schema: s.optional(s.string()) },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listJobExecutionsForJobResponseSchema },
        errorFactory: Jobs.ListJobExecutionsForJobError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender List Jobs
   *
   * @remarks
   * Lists jobs.
   *
   * Requires permission to access the ListJobs action.
   *
   * @returns Success
   *
   * @throws {@link Jobs.ListJobsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listJobs(
    request: Jobs.ListJobsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListJobsResponse, Jobs.ListJobsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/jobs"),
        auth: this.#auth.hmac,
        pathParams: [],
        query: [
          { name: "status", value: request.status, schema: s.optional(s.lazy(() => jobStatusSchema)) },
          {
            name: "targetSelection",
            value: request.targetSelection,
            schema: s.optional(s.lazy(() => targetSelectionSchema)),
          },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "thingGroupName", value: request.thingGroupName, schema: s.optional(s.string()) },
          { name: "thingGroupId", value: request.thingGroupId, schema: s.optional(s.string()) },
          { name: "namespaceId", value: request.namespaceId, schema: s.optional(s.string()) },
        ],
        headers: [
          { name: "X-Amz-Content-Sha256", value: request.xAmzContentSha256, schema: s.optional(s.string()) },
          { name: "X-Amz-Date", value: request.xAmzDate, schema: s.optional(s.string()) },
          { name: "X-Amz-Algorithm", value: request.xAmzAlgorithm, schema: s.optional(s.string()) },
          { name: "X-Amz-Credential", value: request.xAmzCredential, schema: s.optional(s.string()) },
          { name: "X-Amz-Security-Token", value: request.xAmzSecurityToken, schema: s.optional(s.string()) },
          { name: "X-Amz-Signature", value: request.xAmzSignature, schema: s.optional(s.string()) },
          { name: "X-Amz-SignedHeaders", value: request.xAmzSignedHeaders, schema: s.optional(s.string()) },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listJobsResponseInternalSchema },
        errorFactory: Jobs.ListJobsError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Update Job
   *
   * @remarks
   * Updates supported fields of the specified job.
   *
   * Requires permission to access the UpdateJob action.
   *
   * @returns Success
   *
   * @throws {@link Jobs.UpdateJobError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateJob(
    request: Jobs.UpdateJobRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Jobs.UpdateJobError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/jobs/{jobId}"),
        auth: this.#auth.hmac,
        pathParams: [{ name: "jobId", value: request.jobId, schema: s.string() }],
        query: [{ name: "namespaceId", value: request.namespaceId, schema: s.optional(s.string()) }],
        headers: [
          { name: "X-Amz-Content-Sha256", value: request.xAmzContentSha256, schema: s.optional(s.string()) },
          { name: "X-Amz-Date", value: request.xAmzDate, schema: s.optional(s.string()) },
          { name: "X-Amz-Algorithm", value: request.xAmzAlgorithm, schema: s.optional(s.string()) },
          { name: "X-Amz-Credential", value: request.xAmzCredential, schema: s.optional(s.string()) },
          { name: "X-Amz-Security-Token", value: request.xAmzSecurityToken, schema: s.optional(s.string()) },
          { name: "X-Amz-Signature", value: request.xAmzSignature, schema: s.optional(s.string()) },
          { name: "X-Amz-SignedHeaders", value: request.xAmzSignedHeaders, schema: s.optional(s.string()) },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "json", value: request.body, schema: jobsRequestUpdateJobInternalSchema },
      },
      {
        success: { kind: "empty" },
        errorFactory: Jobs.UpdateJobError,
      },
      options,
    );
  }
}

export namespace Jobs {
  export type AssociateTargetsWithJobRequest = {
    /** The unique identifier you assigned to this job when it was created. */
    jobId: string;
    /**
     * <p>The namespace used to indicate that a job is a customer-managed job.</p> <p>When you
     * specify a value for this parameter, Amazon Web Services IoT Core sends jobs notifications to
     * MQTT topics that contain the value in the following format.</p> <p>
     * <code>$aws/things/<i>THING_NAME</i>/jobs/<i>JOB_ID</i>/notify-namespace-<i>NAMESPACE_ID</i>/</code>
     * </p> <note> <p>The <code>namespaceId</code> feature is in public preview.</p> </note>
     */
    namespaceId?: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
    body: JobsTargetsRequest;
  };

  export const associateTargetsWithJobRequestSchema: Schema<AssociateTargetsWithJobRequest> = s.lazySchema(
    () =>
      s.object<AssociateTargetsWithJobRequest>({
        jobId: s.string().check(s.minLength(1), s.maxLength(64), s.pattern("[a-zA-Z0-9_-]+")),
        namespaceId: s.optional(s.string().check(s.pattern("[a-zA-Z0-9_-]+"))),
        xAmzContentSha256: s.optional(s.string()),
        xAmzDate: s.optional(s.string()),
        xAmzAlgorithm: s.optional(s.string()),
        xAmzCredential: s.optional(s.string()),
        xAmzSecurityToken: s.optional(s.string()),
        xAmzSignature: s.optional(s.string()),
        xAmzSignedHeaders: s.optional(s.string()),
        body: jobsTargetsRequestSchema,
      }),
  );

  export class AssociateTargetsWithJobError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Declared<"error484", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<AssociateTargetsWithJobError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
      { on: 484, kind: "error484", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type CancelJobRequest = {
    /** The unique identifier you assigned to this job when it was created. */
    jobId: string;
    /**
     * <p>(Optional) If <code>true</code> job executions with status "IN_PROGRESS" and "QUEUED" are
     * canceled, otherwise only job executions with status "QUEUED" are canceled. The default is
     * <code>false</code>.</p> <p>Canceling a job which is "IN_PROGRESS", will cause a device which
     * is executing the job to be unable to update the job execution status. Use caution and ensure
     * that each device executing a job which is canceled is able to recover to a valid state.</p>
     */
    force?: boolean;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
    body: JobsCancelRequest;
  };

  export const cancelJobRequestSchema: Schema<CancelJobRequest> = s.lazySchema(() =>
    s.object<CancelJobRequest>({
      jobId: s.string().check(s.minLength(1), s.maxLength(64), s.pattern("[a-zA-Z0-9_-]+")),
      force: s.optional(s.boolean()),
      xAmzContentSha256: s.optional(s.string()),
      xAmzDate: s.optional(s.string()),
      xAmzAlgorithm: s.optional(s.string()),
      xAmzCredential: s.optional(s.string()),
      xAmzSecurityToken: s.optional(s.string()),
      xAmzSignature: s.optional(s.string()),
      xAmzSignedHeaders: s.optional(s.string()),
      body: jobsCancelRequestSchema,
    }),
  );

  export class CancelJobError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Declared<"error484", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<CancelJobError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
      { on: 484, kind: "error484", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type CreateJobRequest = {
    /**
     * A job identifier which must be unique for your Amazon Web Services account. We recommend
     * using a UUID. Alpha-numeric characters, "-" and "_" are valid for use here.
     */
    jobId: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
    body: JobsRequest;
  };

  export const createJobRequestSchema: Schema<CreateJobRequest> = s.lazySchema(() =>
    s.object<CreateJobRequest>({
      jobId: s.string().check(s.minLength(1), s.maxLength(64), s.pattern("[a-zA-Z0-9_-]+")),
      xAmzContentSha256: s.optional(s.string()),
      xAmzDate: s.optional(s.string()),
      xAmzAlgorithm: s.optional(s.string()),
      xAmzCredential: s.optional(s.string()),
      xAmzSecurityToken: s.optional(s.string()),
      xAmzSignature: s.optional(s.string()),
      xAmzSignedHeaders: s.optional(s.string()),
      body: jobsRequestSchema,
    }),
  );

  export class CreateJobError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Declared<"error484", unknown>
      | Declared<"error485", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateJobError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
      { on: 484, kind: "error484", decode: { kind: "json", schema: s.unknown() } },
      { on: 485, kind: "error485", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type DeleteJobRequest = {
    /**
     * <p>The ID of the job to be deleted.</p> <p>After a job deletion is completed, you may reuse
     * this jobId when you create a new job. However, this is not recommended, and you must ensure
     * that your devices are not using the jobId to refer to the deleted job.</p>
     */
    jobId: string;
    /**
     * <p>(Optional) When true, you can delete a job which is "IN_PROGRESS". Otherwise, you can only
     * delete a job which is in a terminal state ("COMPLETED" or "CANCELED") or an exception will
     * occur. The default is false.</p> <note> <p>Deleting a job which is "IN_PROGRESS", will cause
     * a device which is executing the job to be unable to access job information or update the job
     * execution status. Use caution and ensure that each device executing a job which is deleted is
     * able to recover to a valid state.</p> </note>
     */
    force?: boolean;
    /**
     * <p>The namespace used to indicate that a job is a customer-managed job.</p> <p>When you
     * specify a value for this parameter, Amazon Web Services IoT Core sends jobs notifications to
     * MQTT topics that contain the value in the following format.</p> <p>
     * <code>$aws/things/<i>THING_NAME</i>/jobs/<i>JOB_ID</i>/notify-namespace-<i>NAMESPACE_ID</i>/</code>
     * </p> <note> <p>The <code>namespaceId</code> feature is in public preview.</p> </note>
     */
    namespaceId?: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const deleteJobRequestSchema: Schema<DeleteJobRequest> = s.lazySchema(() =>
    s.object<DeleteJobRequest>({
      jobId: s.string().check(s.minLength(1), s.maxLength(64), s.pattern("[a-zA-Z0-9_-]+")),
      force: s.optional(s.boolean()),
      namespaceId: s.optional(s.string().check(s.pattern("[a-zA-Z0-9_-]+"))),
      xAmzContentSha256: s.optional(s.string()),
      xAmzDate: s.optional(s.string()),
      xAmzAlgorithm: s.optional(s.string()),
      xAmzCredential: s.optional(s.string()),
      xAmzSecurityToken: s.optional(s.string()),
      xAmzSignature: s.optional(s.string()),
      xAmzSignedHeaders: s.optional(s.string()),
    }),
  );

  export class DeleteJobError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Declared<"error484", unknown>
      | Declared<"error485", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteJobError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
      { on: 484, kind: "error484", decode: { kind: "json", schema: s.unknown() } },
      { on: 485, kind: "error485", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type DescribeJobRequest = {
    /** The unique identifier you assigned to this job when it was created. */
    jobId: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const describeJobRequestSchema: Schema<DescribeJobRequest> = s.lazySchema(() =>
    s.object<DescribeJobRequest>({
      jobId: s.string().check(s.minLength(1), s.maxLength(64), s.pattern("[a-zA-Z0-9_-]+")),
      xAmzContentSha256: s.optional(s.string()),
      xAmzDate: s.optional(s.string()),
      xAmzAlgorithm: s.optional(s.string()),
      xAmzCredential: s.optional(s.string()),
      xAmzSecurityToken: s.optional(s.string()),
      xAmzSignature: s.optional(s.string()),
      xAmzSignedHeaders: s.optional(s.string()),
    }),
  );

  export class DescribeJobError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeJobError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type GetJobDocumentRequest = {
    /** The unique identifier you assigned to this job when it was created. */
    jobId: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const getJobDocumentRequestSchema: Schema<GetJobDocumentRequest> = s.lazySchema(() =>
    s.object<GetJobDocumentRequest>({
      jobId: s.string().check(s.minLength(1), s.maxLength(64), s.pattern("[a-zA-Z0-9_-]+")),
      xAmzContentSha256: s.optional(s.string()),
      xAmzDate: s.optional(s.string()),
      xAmzAlgorithm: s.optional(s.string()),
      xAmzCredential: s.optional(s.string()),
      xAmzSecurityToken: s.optional(s.string()),
      xAmzSignature: s.optional(s.string()),
      xAmzSignedHeaders: s.optional(s.string()),
    }),
  );

  export class GetJobDocumentError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetJobDocumentError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type ListJobExecutionsForJobRequest = {
    /** The unique identifier you assigned to this job when it was created. */
    jobId: string;
    /** The status of the job. */
    status?: JobExecutionStatus;
    /** The maximum number of results to be returned per request. */
    maxResults?: number;
    /** The token to retrieve the next set of results. */
    nextToken?: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const listJobExecutionsForJobRequestSchema: Schema<ListJobExecutionsForJobRequest> = s.lazySchema(
    () =>
      s.object<ListJobExecutionsForJobRequest>({
        jobId: s.string().check(s.minLength(1), s.maxLength(64), s.pattern("[a-zA-Z0-9_-]+")),
        status: s.optional(s.lazy(() => jobExecutionStatusSchema)),
        maxResults: s.optional(s.int().check(s.gte(1), s.lte(250))),
        nextToken: s.optional(s.string()),
        xAmzContentSha256: s.optional(s.string()),
        xAmzDate: s.optional(s.string()),
        xAmzAlgorithm: s.optional(s.string()),
        xAmzCredential: s.optional(s.string()),
        xAmzSecurityToken: s.optional(s.string()),
        xAmzSignature: s.optional(s.string()),
        xAmzSignedHeaders: s.optional(s.string()),
      }),
  );

  export class ListJobExecutionsForJobError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListJobExecutionsForJobError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type ListJobsRequest = {
    /** An optional filter that lets you search for jobs that have the specified status. */
    status?: JobStatus;
    /**
     * <p>Specifies whether the job will continue to run (CONTINUOUS), or will be complete after all
     * those things specified as targets have completed the job (SNAPSHOT). If continuous, the job
     * may also be run on a thing when a change is detected in a target. For example, a job will run
     * on a thing when the thing is added to a target group, even after the job was completed by all
     * things originally in the group. </p> <note> <p>We recommend that you use continuous jobs
     * instead of snapshot jobs for dynamic thing group targets. By using continuous jobs, devices
     * that join the group receive the job execution even after the job has been created.</p>
     * </note>
     */
    targetSelection?: TargetSelection;
    /** The maximum number of results to return per request. */
    maxResults?: number;
    /** The token to retrieve the next set of results. */
    nextToken?: string;
    /** A filter that limits the returned jobs to those for the specified group. */
    thingGroupName?: string;
    /** A filter that limits the returned jobs to those for the specified group. */
    thingGroupId?: string;
    /**
     * <p>The namespace used to indicate that a job is a customer-managed job.</p> <p>When you
     * specify a value for this parameter, Amazon Web Services IoT Core sends jobs notifications to
     * MQTT topics that contain the value in the following format.</p> <p>
     * <code>$aws/things/<i>THING_NAME</i>/jobs/<i>JOB_ID</i>/notify-namespace-<i>NAMESPACE_ID</i>/</code>
     * </p> <note> <p>The <code>namespaceId</code> feature is in public preview.</p> </note>
     */
    namespaceId?: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const listJobsRequestSchema: Schema<ListJobsRequest> = s.lazySchema(() =>
    s.object<ListJobsRequest>({
      status: s.optional(s.lazy(() => jobStatusSchema)),
      targetSelection: s.optional(s.lazy(() => targetSelectionSchema)),
      maxResults: s.optional(s.int().check(s.gte(1), s.lte(250))),
      nextToken: s.optional(s.string()),
      thingGroupName: s.optional(
        s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+")),
      ),
      thingGroupId: s.optional(
        s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9\\-]+")),
      ),
      namespaceId: s.optional(s.string().check(s.pattern("[a-zA-Z0-9_-]+"))),
      xAmzContentSha256: s.optional(s.string()),
      xAmzDate: s.optional(s.string()),
      xAmzAlgorithm: s.optional(s.string()),
      xAmzCredential: s.optional(s.string()),
      xAmzSecurityToken: s.optional(s.string()),
      xAmzSignature: s.optional(s.string()),
      xAmzSignedHeaders: s.optional(s.string()),
    }),
  );

  export class ListJobsError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListJobsError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type UpdateJobRequest = {
    /** The ID of the job to be updated. */
    jobId: string;
    /**
     * <p>The namespace used to indicate that a job is a customer-managed job.</p> <p>When you
     * specify a value for this parameter, Amazon Web Services IoT Core sends jobs notifications to
     * MQTT topics that contain the value in the following format.</p> <p>
     * <code>$aws/things/<i>THING_NAME</i>/jobs/<i>JOB_ID</i>/notify-namespace-<i>NAMESPACE_ID</i>/</code>
     * </p> <note> <p>The <code>namespaceId</code> feature is in public preview.</p> </note>
     */
    namespaceId?: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
    body: JobsRequestUpdateJob;
  };

  export const updateJobRequestSchema: Schema<UpdateJobRequest> = s.lazySchema(() =>
    s.object<UpdateJobRequest>({
      jobId: s.string().check(s.minLength(1), s.maxLength(64), s.pattern("[a-zA-Z0-9_-]+")),
      namespaceId: s.optional(s.string().check(s.pattern("[a-zA-Z0-9_-]+"))),
      xAmzContentSha256: s.optional(s.string()),
      xAmzDate: s.optional(s.string()),
      xAmzAlgorithm: s.optional(s.string()),
      xAmzCredential: s.optional(s.string()),
      xAmzSecurityToken: s.optional(s.string()),
      xAmzSignature: s.optional(s.string()),
      xAmzSignedHeaders: s.optional(s.string()),
      body: jobsRequestUpdateJobSchema,
    }),
  );

  export class UpdateJobError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateJobError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
    ];
  }
}
