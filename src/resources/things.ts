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
  createThingResponseInternalSchema,
  type CreateThingResponse,
} from "../models/create-thing-response.js";
import {
  describeJobExecutionResponseInternalSchema,
  type DescribeJobExecutionResponse,
} from "../models/describe-job-execution-response.js";
import {
  describeThingResponseInternalSchema,
  type DescribeThingResponse,
} from "../models/describe-thing-response.js";
import { jobExecutionStatusSchema, type JobExecutionStatus } from "../models/job-execution-status.js";
import {
  listJobExecutionsForThingResponseInternalSchema,
  type ListJobExecutionsForThingResponse,
} from "../models/list-job-executions-for-thing-response.js";
import {
  listThingGroupsForThingResponseInternalSchema,
  type ListThingGroupsForThingResponse,
} from "../models/list-thing-groups-for-thing-response.js";
import {
  listThingPrincipalsResponseSchema,
  type ListThingPrincipalsResponse,
} from "../models/list-thing-principals-response.js";
import { listThingsResponseInternalSchema, type ListThingsResponse } from "../models/list-things-response.js";
import {
  registerThingResponseInternalSchema,
  type RegisterThingResponse,
} from "../models/register-thing-response.js";
import {
  thingsJobsCancelRequestInternalSchema,
  thingsJobsCancelRequestSchema,
  type ThingsJobsCancelRequest,
} from "../models/things-jobs-cancel-request.js";
import {
  thingsRequestRegisterThingInternalSchema,
  type ThingsRequestRegisterThing,
} from "../models/things-request-register-thing.js";
import {
  thingsRequestUpdateThingInternalSchema,
  thingsRequestUpdateThingSchema,
  type ThingsRequestUpdateThing,
} from "../models/things-request-update-thing.js";
import {
  thingsRequestInternalSchema,
  thingsRequestSchema,
  type ThingsRequest,
} from "../models/things-request.js";
import type { Servers } from "../servers.js";

export class Things {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Amazon IoT Device Defender Attach Thing Principal
   *
   * @remarks
   * Attaches the specified principal to the specified thing. A principal can be X.509 certificates,
   * Amazon Cognito identities or federated identities.
   *
   * Requires permission to access the AttachThingPrincipal action.
   *
   * @returns Success
   *
   * @throws {@link Things.AttachThingPrincipalError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  attachThingPrincipal(
    request: Things.AttachThingPrincipalRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Things.AttachThingPrincipalError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/things/{thingName}/principals#x-amzn-principal"),
        auth: this.#auth.hmac,
        pathParams: [{ name: "thingName", value: request.thingName, schema: s.string() }],
        query: [],
        headers: [
          { name: "x-amzn-principal", value: request.xAmznPrincipal, schema: s.string() },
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
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Things.AttachThingPrincipalError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Cancel Job Execution
   *
   * @remarks
   * Cancels the execution of a job for a given thing.
   *
   * Requires permission to access the CancelJobExecution action.
   *
   * @returns Success
   *
   * @throws {@link Things.CancelJobExecutionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  cancelJobExecution(
    request: Things.CancelJobExecutionRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Things.CancelJobExecutionError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/things/{thingName}/jobs/{jobId}/cancel"),
        auth: this.#auth.hmac,
        pathParams: [
          { name: "jobId", value: request.jobId, schema: s.string() },
          { name: "thingName", value: request.thingName, schema: s.string() },
        ],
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
        body: { kind: "json", value: request.body, schema: thingsJobsCancelRequestInternalSchema },
      },
      {
        success: { kind: "empty" },
        errorFactory: Things.CancelJobExecutionError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Create Thing
   *
   * @remarks
   * Creates a thing record in the registry. If this call is made multiple times using the same
   * thing name and configuration, the call will succeed. If this call is made with the same thing
   * name but different configuration a ResourceAlreadyExistsException is thrown.
   *
   * This is a control plane operation. See Authorization for information about authorizing control
   * plane actions.
   *
   * Requires permission to access the CreateThing action.
   *
   * @returns Success
   *
   * @throws {@link Things.CreateThingError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createThing(
    request: Things.CreateThingRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateThingResponse, Things.CreateThingError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/things/{thingName}"),
        auth: this.#auth.hmac,
        pathParams: [{ name: "thingName", value: request.thingName, schema: s.string() }],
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
        body: { kind: "json", value: request.body, schema: thingsRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: createThingResponseInternalSchema },
        errorFactory: Things.CreateThingError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Delete Job Execution
   *
   * @remarks
   * Deletes a job execution.
   *
   * Requires permission to access the DeleteJobExecution action.
   *
   * @returns Success
   *
   * @throws {@link Things.DeleteJobExecutionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteJobExecution(
    request: Things.DeleteJobExecutionRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Things.DeleteJobExecutionError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default(
          "/things/{thingName}/jobs/{jobId}/executionNumber/{executionNumber}",
        ),
        auth: this.#auth.hmac,
        pathParams: [
          { name: "jobId", value: request.jobId, schema: s.string() },
          { name: "thingName", value: request.thingName, schema: s.string() },
          { name: "executionNumber", value: request.executionNumber, schema: s.int() },
        ],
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
        errorFactory: Things.DeleteJobExecutionError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Delete Thing
   *
   * @remarks
   * Deletes the specified thing. Returns successfully with no error if the deletion is successful
   * or you specify a thing that doesn't exist.
   *
   * Requires permission to access the DeleteThing action.
   *
   * @returns Success
   *
   * @throws {@link Things.DeleteThingError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteThing(
    request: Things.DeleteThingRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Things.DeleteThingError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/things/{thingName}"),
        auth: this.#auth.hmac,
        pathParams: [{ name: "thingName", value: request.thingName, schema: s.string() }],
        query: [{ name: "expectedVersion", value: request.expectedVersion, schema: s.optional(s.int()) }],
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
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Things.DeleteThingError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Describe Job Execution
   *
   * @remarks
   * Describes a job execution.
   *
   * Requires permission to access the DescribeJobExecution action.
   *
   * @returns Success
   *
   * @throws {@link Things.DescribeJobExecutionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeJobExecution(
    request: Things.DescribeJobExecutionRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeJobExecutionResponse, Things.DescribeJobExecutionError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/things/{thingName}/jobs/{jobId}"),
        auth: this.#auth.hmac,
        pathParams: [
          { name: "jobId", value: request.jobId, schema: s.string() },
          { name: "thingName", value: request.thingName, schema: s.string() },
        ],
        query: [{ name: "executionNumber", value: request.executionNumber, schema: s.optional(s.int()) }],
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
        success: { kind: "json", schema: describeJobExecutionResponseInternalSchema },
        errorFactory: Things.DescribeJobExecutionError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Describe Thing
   *
   * @remarks
   * Gets information about the specified thing.
   *
   * Requires permission to access the DescribeThing action.
   *
   * @returns Success
   *
   * @throws {@link Things.DescribeThingError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeThing(
    request: Things.DescribeThingRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeThingResponse, Things.DescribeThingError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/things/{thingName}"),
        auth: this.#auth.hmac,
        pathParams: [{ name: "thingName", value: request.thingName, schema: s.string() }],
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
        success: { kind: "json", schema: describeThingResponseInternalSchema },
        errorFactory: Things.DescribeThingError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Detach Thing Principal
   *
   * @remarks
   * Detaches the specified principal from the specified thing. A principal can be X.509
   * certificates, IAM users, groups, and roles, Amazon Cognito identities or federated identities.
   *
   * This call is asynchronous. It might take several seconds for the detachment to propagate.
   *
   * Requires permission to access the DetachThingPrincipal action.
   *
   * @returns Success
   *
   * @throws {@link Things.DetachThingPrincipalError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  detachThingPrincipal(
    request: Things.DetachThingPrincipalRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Things.DetachThingPrincipalError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/things/{thingName}/principals#x-amzn-principal"),
        auth: this.#auth.hmac,
        pathParams: [{ name: "thingName", value: request.thingName, schema: s.string() }],
        query: [],
        headers: [
          { name: "x-amzn-principal", value: request.xAmznPrincipal, schema: s.string() },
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
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Things.DetachThingPrincipalError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender List Job Executions for Thing
   *
   * @remarks
   * Lists the job executions for the specified thing.
   *
   * Requires permission to access the ListJobExecutionsForThing action.
   *
   * @returns Success
   *
   * @throws {@link Things.ListJobExecutionsForThingError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listJobExecutionsForThing(
    request: Things.ListJobExecutionsForThingRequest,
    options?: RequestOptions,
  ): ApiPromise<ListJobExecutionsForThingResponse, Things.ListJobExecutionsForThingError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/things/{thingName}/jobs"),
        auth: this.#auth.hmac,
        pathParams: [{ name: "thingName", value: request.thingName, schema: s.string() }],
        query: [
          {
            name: "status",
            value: request.status,
            schema: s.optional(s.lazy(() => jobExecutionStatusSchema)),
          },
          { name: "namespaceId", value: request.namespaceId, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "jobId", value: request.jobId, schema: s.optional(s.string()) },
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
        success: { kind: "json", schema: listJobExecutionsForThingResponseInternalSchema },
        errorFactory: Things.ListJobExecutionsForThingError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender List Thing Groups for Thing
   *
   * @remarks
   * List the thing groups to which the specified thing belongs.
   *
   * Requires permission to access the ListThingGroupsForThing action.
   *
   * @returns Success
   *
   * @throws {@link Things.ListThingGroupsForThingError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listThingGroupsForThing(
    request: Things.ListThingGroupsForThingRequest,
    options?: RequestOptions,
  ): ApiPromise<ListThingGroupsForThingResponse, Things.ListThingGroupsForThingError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/things/{thingName}/thing-groups"),
        auth: this.#auth.hmac,
        pathParams: [{ name: "thingName", value: request.thingName, schema: s.string() }],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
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
        success: { kind: "json", schema: listThingGroupsForThingResponseInternalSchema },
        errorFactory: Things.ListThingGroupsForThingError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender List Thing Principals
   *
   * @remarks
   * Lists the principals associated with the specified thing. A principal can be X.509
   * certificates, IAM users, groups, and roles, Amazon Cognito identities or federated identities.
   *
   * Requires permission to access the ListThingPrincipals action.
   *
   * @returns Success
   *
   * @throws {@link Things.ListThingPrincipalsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listThingPrincipals(
    request: Things.ListThingPrincipalsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListThingPrincipalsResponse, Things.ListThingPrincipalsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/things/{thingName}/principals"),
        auth: this.#auth.hmac,
        pathParams: [{ name: "thingName", value: request.thingName, schema: s.string() }],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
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
        success: { kind: "json", schema: listThingPrincipalsResponseSchema },
        errorFactory: Things.ListThingPrincipalsError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender List Things
   *
   * @remarks
   * Lists your things. Use the attributeName and attributeValue parameters to filter your things.
   * For example, calling ListThings with attributeName=Color and attributeValue=Red retrieves all
   * things in the registry that contain an attribute Color with the value Red. For more
   * information, see List Things from the Amazon Web Services IoT Core Developer Guide.
   *
   * Requires permission to access the ListThings action.
   *
   * You will not be charged for calling this API if an Access denied error is returned. You will
   * also not be charged if no attributes or pagination token was provided in request and no
   * pagination token and no results were returned.
   *
   * @returns Success
   *
   * @throws {@link Things.ListThingsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listThings(
    request: Things.ListThingsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListThingsResponse, Things.ListThingsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/things"),
        auth: this.#auth.hmac,
        pathParams: [],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "attributeName", value: request.attributeName, schema: s.optional(s.string()) },
          { name: "attributeValue", value: request.attributeValue, schema: s.optional(s.string()) },
          { name: "thingTypeName", value: request.thingTypeName, schema: s.optional(s.string()) },
          {
            name: "usePrefixAttributeValue",
            value: request.usePrefixAttributeValue,
            schema: s.optional(s.boolean()),
          },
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
        success: { kind: "json", schema: listThingsResponseInternalSchema },
        errorFactory: Things.ListThingsError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Register Thing
   *
   * @remarks
   * Provisions a thing in the device registry. RegisterThing calls other IoT control plane APIs.
   * These calls might exceed your account level IoT Throttling Limits and cause throttle errors.
   * Please contact Amazon Web Services Customer Support to raise your throttling limits if
   * necessary.
   *
   * Requires permission to access the RegisterThing action.
   *
   * @returns Success
   *
   * @throws {@link Things.RegisterThingError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  registerThing(
    request: Things.RegisterThingRequest,
    options?: RequestOptions,
  ): ApiPromise<RegisterThingResponse, Things.RegisterThingError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/things"),
        auth: this.#auth.hmac,
        pathParams: [],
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
        body: { kind: "json", value: request.body, schema: thingsRequestRegisterThingInternalSchema },
      },
      {
        success: { kind: "json", schema: registerThingResponseInternalSchema },
        errorFactory: Things.RegisterThingError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Update Thing
   *
   * @remarks
   * Updates the data for a thing.
   *
   * Requires permission to access the UpdateThing action.
   *
   * @returns Success
   *
   * @throws {@link Things.UpdateThingError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateThing(
    request: Things.UpdateThingRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Things.UpdateThingError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/things/{thingName}"),
        auth: this.#auth.hmac,
        pathParams: [{ name: "thingName", value: request.thingName, schema: s.string() }],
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
        body: { kind: "json", value: request.body, schema: thingsRequestUpdateThingInternalSchema },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Things.UpdateThingError,
      },
      options,
    );
  }
}

export namespace Things {
  export type AttachThingPrincipalRequest = {
    /** The name of the thing. */
    thingName: string;
    /**
     * The principal, which can be a certificate ARN (as returned from the CreateCertificate
     * operation) or an Amazon Cognito ID.
     */
    xAmznPrincipal: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const attachThingPrincipalRequestSchema: Schema<AttachThingPrincipalRequest> = s.lazySchema(() =>
    s.object<AttachThingPrincipalRequest>({
      thingName: s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+")),
      xAmznPrincipal: s.string(),
      xAmzContentSha256: s.optional(s.string()),
      xAmzDate: s.optional(s.string()),
      xAmzAlgorithm: s.optional(s.string()),
      xAmzCredential: s.optional(s.string()),
      xAmzSecurityToken: s.optional(s.string()),
      xAmzSignature: s.optional(s.string()),
      xAmzSignedHeaders: s.optional(s.string()),
    }),
  );

  export class AttachThingPrincipalError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Declared<"error484", unknown>
      | Declared<"error485", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<AttachThingPrincipalError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
      { on: 484, kind: "error484", decode: { kind: "json", schema: s.unknown() } },
      { on: 485, kind: "error485", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type CancelJobExecutionRequest = {
    /** The ID of the job to be canceled. */
    jobId: string;
    /** The name of the thing whose execution of the job will be canceled. */
    thingName: string;
    /**
     * <p>(Optional) If <code>true</code> the job execution will be canceled if it has status
     * IN_PROGRESS or QUEUED, otherwise the job execution will be canceled only if it has status
     * QUEUED. If you attempt to cancel a job execution that is IN_PROGRESS, and you do not set
     * <code>force</code> to <code>true</code>, then an <code>InvalidStateTransitionException</code>
     * will be thrown. The default is <code>false</code>.</p> <p>Canceling a job execution which is
     * "IN_PROGRESS", will cause the device to be unable to update the job execution status. Use
     * caution and ensure that the device is able to recover to a valid state.</p>
     */
    force?: boolean;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
    body: ThingsJobsCancelRequest;
  };

  export const cancelJobExecutionRequestSchema: Schema<CancelJobExecutionRequest> = s.lazySchema(() =>
    s.object<CancelJobExecutionRequest>({
      jobId: s.string().check(s.minLength(1), s.maxLength(64), s.pattern("[a-zA-Z0-9_-]+")),
      thingName: s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+")),
      force: s.optional(s.boolean()),
      xAmzContentSha256: s.optional(s.string()),
      xAmzDate: s.optional(s.string()),
      xAmzAlgorithm: s.optional(s.string()),
      xAmzCredential: s.optional(s.string()),
      xAmzSecurityToken: s.optional(s.string()),
      xAmzSignature: s.optional(s.string()),
      xAmzSignedHeaders: s.optional(s.string()),
      body: thingsJobsCancelRequestSchema,
    }),
  );

  export class CancelJobExecutionError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Declared<"error484", unknown>
      | Declared<"error485", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<CancelJobExecutionError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
      { on: 484, kind: "error484", decode: { kind: "json", schema: s.unknown() } },
      { on: 485, kind: "error485", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type CreateThingRequest = {
    /**
     * <p>The name of the thing to create.</p> <p>You can't change a thing's name after you create
     * it. To change a thing's name, you must create a new thing, give it the new name, and then
     * delete the old thing.</p>
     */
    thingName: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
    body: ThingsRequest;
  };

  export const createThingRequestSchema: Schema<CreateThingRequest> = s.lazySchema(() =>
    s.object<CreateThingRequest>({
      thingName: s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+")),
      xAmzContentSha256: s.optional(s.string()),
      xAmzDate: s.optional(s.string()),
      xAmzAlgorithm: s.optional(s.string()),
      xAmzCredential: s.optional(s.string()),
      xAmzSecurityToken: s.optional(s.string()),
      xAmzSignature: s.optional(s.string()),
      xAmzSignedHeaders: s.optional(s.string()),
      body: thingsRequestSchema,
    }),
  );

  export class CreateThingError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Declared<"error484", unknown>
      | Declared<"error485", unknown>
      | Declared<"error486", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateThingError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
      { on: 484, kind: "error484", decode: { kind: "json", schema: s.unknown() } },
      { on: 485, kind: "error485", decode: { kind: "json", schema: s.unknown() } },
      { on: 486, kind: "error486", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type DeleteJobExecutionRequest = {
    /** The ID of the job whose execution on a particular device will be deleted. */
    jobId: string;
    /** The name of the thing whose job execution will be deleted. */
    thingName: string;
    /**
     * <p>The ID of the job execution to be deleted. The <code>executionNumber</code> refers to the
     * execution of a particular job on a particular device.</p> <p>Note that once a job execution
     * is deleted, the <code>executionNumber</code> may be reused by IoT, so be sure you get and use
     * the correct value here.</p>
     */
    executionNumber: number;
    /**
     * <p>(Optional) When true, you can delete a job execution which is "IN_PROGRESS". Otherwise,
     * you can only delete a job execution which is in a terminal state ("SUCCEEDED", "FAILED",
     * "REJECTED", "REMOVED" or "CANCELED") or an exception will occur. The default is false.</p>
     * <note> <p>Deleting a job execution which is "IN_PROGRESS", will cause the device to be unable
     * to access job information or update the job execution status. Use caution and ensure that the
     * device is able to recover to a valid state.</p> </note>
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

  export const deleteJobExecutionRequestSchema: Schema<DeleteJobExecutionRequest> = s.lazySchema(() =>
    s.object<DeleteJobExecutionRequest>({
      jobId: s.string().check(s.minLength(1), s.maxLength(64), s.pattern("[a-zA-Z0-9_-]+")),
      thingName: s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+")),
      executionNumber: s.int(),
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

  export class DeleteJobExecutionError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Declared<"error484", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteJobExecutionError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
      { on: 484, kind: "error484", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type DeleteThingRequest = {
    /** The name of the thing to delete. */
    thingName: string;
    /**
     * The expected version of the thing record in the registry. If the version of the record in the
     * registry does not match the expected version specified in the request, the
     * <code>DeleteThing</code> request is rejected with a <code>VersionConflictException</code>.
     */
    expectedVersion?: number;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const deleteThingRequestSchema: Schema<DeleteThingRequest> = s.lazySchema(() =>
    s.object<DeleteThingRequest>({
      thingName: s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+")),
      expectedVersion: s.optional(s.int()),
      xAmzContentSha256: s.optional(s.string()),
      xAmzDate: s.optional(s.string()),
      xAmzAlgorithm: s.optional(s.string()),
      xAmzCredential: s.optional(s.string()),
      xAmzSecurityToken: s.optional(s.string()),
      xAmzSignature: s.optional(s.string()),
      xAmzSignedHeaders: s.optional(s.string()),
    }),
  );

  export class DeleteThingError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Declared<"error484", unknown>
      | Declared<"error485", unknown>
      | Declared<"error486", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteThingError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
      { on: 484, kind: "error484", decode: { kind: "json", schema: s.unknown() } },
      { on: 485, kind: "error485", decode: { kind: "json", schema: s.unknown() } },
      { on: 486, kind: "error486", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type DescribeJobExecutionRequest = {
    /** The unique identifier you assigned to this job when it was created. */
    jobId: string;
    /** The name of the thing on which the job execution is running. */
    thingName: string;
    /**
     * A string (consisting of the digits "0" through "9" which is used to specify a particular job
     * execution on a particular device.
     */
    executionNumber?: number;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const describeJobExecutionRequestSchema: Schema<DescribeJobExecutionRequest> = s.lazySchema(() =>
    s.object<DescribeJobExecutionRequest>({
      jobId: s.string().check(s.minLength(1), s.maxLength(64), s.pattern("[a-zA-Z0-9_-]+")),
      thingName: s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+")),
      executionNumber: s.optional(s.int()),
      xAmzContentSha256: s.optional(s.string()),
      xAmzDate: s.optional(s.string()),
      xAmzAlgorithm: s.optional(s.string()),
      xAmzCredential: s.optional(s.string()),
      xAmzSecurityToken: s.optional(s.string()),
      xAmzSignature: s.optional(s.string()),
      xAmzSignedHeaders: s.optional(s.string()),
    }),
  );

  export class DescribeJobExecutionError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeJobExecutionError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type DescribeThingRequest = {
    /** The name of the thing. */
    thingName: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const describeThingRequestSchema: Schema<DescribeThingRequest> = s.lazySchema(() =>
    s.object<DescribeThingRequest>({
      thingName: s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+")),
      xAmzContentSha256: s.optional(s.string()),
      xAmzDate: s.optional(s.string()),
      xAmzAlgorithm: s.optional(s.string()),
      xAmzCredential: s.optional(s.string()),
      xAmzSecurityToken: s.optional(s.string()),
      xAmzSignature: s.optional(s.string()),
      xAmzSignedHeaders: s.optional(s.string()),
    }),
  );

  export class DescribeThingError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Declared<"error484", unknown>
      | Declared<"error485", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeThingError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
      { on: 484, kind: "error484", decode: { kind: "json", schema: s.unknown() } },
      { on: 485, kind: "error485", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type DetachThingPrincipalRequest = {
    /** The name of the thing. */
    thingName: string;
    /**
     * If the principal is a certificate, this value must be ARN of the certificate. If the
     * principal is an Amazon Cognito identity, this value must be the ID of the Amazon Cognito
     * identity.
     */
    xAmznPrincipal: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const detachThingPrincipalRequestSchema: Schema<DetachThingPrincipalRequest> = s.lazySchema(() =>
    s.object<DetachThingPrincipalRequest>({
      thingName: s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+")),
      xAmznPrincipal: s.string(),
      xAmzContentSha256: s.optional(s.string()),
      xAmzDate: s.optional(s.string()),
      xAmzAlgorithm: s.optional(s.string()),
      xAmzCredential: s.optional(s.string()),
      xAmzSecurityToken: s.optional(s.string()),
      xAmzSignature: s.optional(s.string()),
      xAmzSignedHeaders: s.optional(s.string()),
    }),
  );

  export class DetachThingPrincipalError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Declared<"error484", unknown>
      | Declared<"error485", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<DetachThingPrincipalError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
      { on: 484, kind: "error484", decode: { kind: "json", schema: s.unknown() } },
      { on: 485, kind: "error485", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type ListJobExecutionsForThingRequest = {
    /** The thing name. */
    thingName: string;
    /** An optional filter that lets you search for jobs that have the specified status. */
    status?: JobExecutionStatus;
    /**
     * <p>The namespace used to indicate that a job is a customer-managed job.</p> <p>When you
     * specify a value for this parameter, Amazon Web Services IoT Core sends jobs notifications to
     * MQTT topics that contain the value in the following format.</p> <p>
     * <code>$aws/things/<i>THING_NAME</i>/jobs/<i>JOB_ID</i>/notify-namespace-<i>NAMESPACE_ID</i>/</code>
     * </p> <note> <p>The <code>namespaceId</code> feature is in public preview.</p> </note>
     */
    namespaceId?: string;
    /** The maximum number of results to be returned per request. */
    maxResults?: number;
    /** The token to retrieve the next set of results. */
    nextToken?: string;
    /** The unique identifier you assigned to this job when it was created. */
    jobId?: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const listJobExecutionsForThingRequestSchema: Schema<ListJobExecutionsForThingRequest> =
    s.lazySchema(() =>
      s.object<ListJobExecutionsForThingRequest>({
        thingName: s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+")),
        status: s.optional(s.lazy(() => jobExecutionStatusSchema)),
        namespaceId: s.optional(s.string().check(s.pattern("[a-zA-Z0-9_-]+"))),
        maxResults: s.optional(s.int().check(s.gte(1), s.lte(250))),
        nextToken: s.optional(s.string()),
        jobId: s.optional(s.string().check(s.minLength(1), s.maxLength(64), s.pattern("[a-zA-Z0-9_-]+"))),
        xAmzContentSha256: s.optional(s.string()),
        xAmzDate: s.optional(s.string()),
        xAmzAlgorithm: s.optional(s.string()),
        xAmzCredential: s.optional(s.string()),
        xAmzSecurityToken: s.optional(s.string()),
        xAmzSignature: s.optional(s.string()),
        xAmzSignedHeaders: s.optional(s.string()),
      }),
    );

  export class ListJobExecutionsForThingError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListJobExecutionsForThingError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type ListThingGroupsForThingRequest = {
    /** The thing name. */
    thingName: string;
    /**
     * To retrieve the next set of results, the <code>nextToken</code> value from a previous
     * response; otherwise <b>null</b> to receive the first set of results.
     */
    nextToken?: string;
    /** The maximum number of results to return at one time. */
    maxResults?: number;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const listThingGroupsForThingRequestSchema: Schema<ListThingGroupsForThingRequest> = s.lazySchema(
    () =>
      s.object<ListThingGroupsForThingRequest>({
        thingName: s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+")),
        nextToken: s.optional(s.string()),
        maxResults: s.optional(s.int().check(s.gte(1), s.lte(250))),
        xAmzContentSha256: s.optional(s.string()),
        xAmzDate: s.optional(s.string()),
        xAmzAlgorithm: s.optional(s.string()),
        xAmzCredential: s.optional(s.string()),
        xAmzSecurityToken: s.optional(s.string()),
        xAmzSignature: s.optional(s.string()),
        xAmzSignedHeaders: s.optional(s.string()),
      }),
  );

  export class ListThingGroupsForThingError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListThingGroupsForThingError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type ListThingPrincipalsRequest = {
    /** The name of the thing. */
    thingName: string;
    /**
     * To retrieve the next set of results, the <code>nextToken</code> value from a previous
     * response; otherwise <b>null</b> to receive the first set of results.
     */
    nextToken?: string;
    /** The maximum number of results to return in this operation. */
    maxResults?: number;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const listThingPrincipalsRequestSchema: Schema<ListThingPrincipalsRequest> = s.lazySchema(() =>
    s.object<ListThingPrincipalsRequest>({
      thingName: s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+")),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int().check(s.gte(1), s.lte(250))),
      xAmzContentSha256: s.optional(s.string()),
      xAmzDate: s.optional(s.string()),
      xAmzAlgorithm: s.optional(s.string()),
      xAmzCredential: s.optional(s.string()),
      xAmzSecurityToken: s.optional(s.string()),
      xAmzSignature: s.optional(s.string()),
      xAmzSignedHeaders: s.optional(s.string()),
    }),
  );

  export class ListThingPrincipalsError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Declared<"error484", unknown>
      | Declared<"error485", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListThingPrincipalsError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
      { on: 484, kind: "error484", decode: { kind: "json", schema: s.unknown() } },
      { on: 485, kind: "error485", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type ListThingsRequest = {
    /**
     * To retrieve the next set of results, the <code>nextToken</code> value from a previous
     * response; otherwise <b>null</b> to receive the first set of results.
     */
    nextToken?: string;
    /** The maximum number of results to return in this operation. */
    maxResults?: number;
    /** The attribute name used to search for things. */
    attributeName?: string;
    /** The attribute value used to search for things. */
    attributeValue?: string;
    /** The name of the thing type used to search for things. */
    thingTypeName?: string;
    /**
     * <p>When <code>true</code>, the action returns the thing resources with attribute values that
     * start with the <code>attributeValue</code> provided.</p> <p>When <code>false</code>, or not
     * present, the action returns only the thing resources with attribute values that match the
     * entire <code>attributeValue</code> provided. </p>
     */
    usePrefixAttributeValue?: boolean;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const listThingsRequestSchema: Schema<ListThingsRequest> = s.lazySchema(() =>
    s.object<ListThingsRequest>({
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int().check(s.gte(1), s.lte(250))),
      attributeName: s.optional(s.string().check(s.maxLength(128), s.pattern("[a-zA-Z0-9_.,@/:#-]+"))),
      attributeValue: s.optional(s.string().check(s.maxLength(800), s.pattern("[a-zA-Z0-9_.,@/:#-]*"))),
      thingTypeName: s.optional(
        s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+")),
      ),
      usePrefixAttributeValue: s.optional(s.boolean()),
      xAmzContentSha256: s.optional(s.string()),
      xAmzDate: s.optional(s.string()),
      xAmzAlgorithm: s.optional(s.string()),
      xAmzCredential: s.optional(s.string()),
      xAmzSecurityToken: s.optional(s.string()),
      xAmzSignature: s.optional(s.string()),
      xAmzSignedHeaders: s.optional(s.string()),
    }),
  );

  export class ListThingsError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Declared<"error484", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListThingsError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
      { on: 484, kind: "error484", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type RegisterThingRequest = {
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
    body: ThingsRequestRegisterThing;
  };

  export class RegisterThingError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Declared<"error484", unknown>
      | Declared<"error485", unknown>
      | Declared<"error486", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<RegisterThingError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
      { on: 484, kind: "error484", decode: { kind: "json", schema: s.unknown() } },
      { on: 485, kind: "error485", decode: { kind: "json", schema: s.unknown() } },
      { on: 486, kind: "error486", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type UpdateThingRequest = {
    /**
     * <p>The name of the thing to update.</p> <p>You can't change a thing's name. To change a
     * thing's name, you must create a new thing, give it the new name, and then delete the old
     * thing.</p>
     */
    thingName: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
    body: ThingsRequestUpdateThing;
  };

  export const updateThingRequestSchema: Schema<UpdateThingRequest> = s.lazySchema(() =>
    s.object<UpdateThingRequest>({
      thingName: s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+")),
      xAmzContentSha256: s.optional(s.string()),
      xAmzDate: s.optional(s.string()),
      xAmzAlgorithm: s.optional(s.string()),
      xAmzCredential: s.optional(s.string()),
      xAmzSecurityToken: s.optional(s.string()),
      xAmzSignature: s.optional(s.string()),
      xAmzSignedHeaders: s.optional(s.string()),
      body: thingsRequestUpdateThingSchema,
    }),
  );

  export class UpdateThingError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Declared<"error484", unknown>
      | Declared<"error485", unknown>
      | Declared<"error486", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateThingError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
      { on: 484, kind: "error484", decode: { kind: "json", schema: s.unknown() } },
      { on: 485, kind: "error485", decode: { kind: "json", schema: s.unknown() } },
      { on: 486, kind: "error486", decode: { kind: "json", schema: s.unknown() } },
    ];
  }
}
