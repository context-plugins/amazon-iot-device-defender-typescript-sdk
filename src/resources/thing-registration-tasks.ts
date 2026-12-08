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
  describeThingRegistrationTaskResponseInternalSchema,
  type DescribeThingRegistrationTaskResponse,
} from "../models/describe-thing-registration-task-response.js";
import {
  listThingRegistrationTaskReportsResponseInternalSchema,
  type ListThingRegistrationTaskReportsResponse,
} from "../models/list-thing-registration-task-reports-response.js";
import {
  listThingRegistrationTasksResponseInternalSchema,
  type ListThingRegistrationTasksResponse,
} from "../models/list-thing-registration-tasks-response.js";
import { reportTypeSchema, type ReportType } from "../models/report-type.js";
import {
  startThingRegistrationTaskResponseInternalSchema,
  type StartThingRegistrationTaskResponse,
} from "../models/start-thing-registration-task-response.js";
import {
  statusAwsIoTThingRegistrationTasksApiSchema,
  type StatusAwsIoTThingRegistrationTasksApi,
} from "../models/status-aws-io-tthing-registration-tasks-api.js";
import {
  thingRegistrationTasksRequestInternalSchema,
  type ThingRegistrationTasksRequest,
} from "../models/thing-registration-tasks-request.js";
import type { Servers } from "../servers.js";

export class ThingRegistrationTasks {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Amazon IoT Device Defender Describe Thing Registration Task
   *
   * @remarks
   * Describes a bulk thing provisioning task.
   *
   * Requires permission to access the DescribeThingRegistrationTask action.
   *
   * @returns Success
   *
   * @throws {@link ThingRegistrationTasks.DescribeThingRegistrationTaskError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeThingRegistrationTask(
    request: ThingRegistrationTasks.DescribeThingRegistrationTaskRequest,
    options?: RequestOptions,
  ): ApiPromise<
    DescribeThingRegistrationTaskResponse,
    ThingRegistrationTasks.DescribeThingRegistrationTaskError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/thing-registration-tasks/{taskId}"),
        auth: this.#auth.hmac,
        pathParams: [{ name: "taskId", value: request.taskId, schema: s.string() }],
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
        success: { kind: "json", schema: describeThingRegistrationTaskResponseInternalSchema },
        errorFactory: ThingRegistrationTasks.DescribeThingRegistrationTaskError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender List Thing Registration Task Reports
   *
   * @remarks
   * Information about the thing registration tasks.
   *
   * @returns Success
   *
   * @throws {@link ThingRegistrationTasks.ListThingRegistrationTaskReportsError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listThingRegistrationTaskReports(
    request: ThingRegistrationTasks.ListThingRegistrationTaskReportsRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ListThingRegistrationTaskReportsResponse,
    ThingRegistrationTasks.ListThingRegistrationTaskReportsError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/thing-registration-tasks/{taskId}/reports#reportType"),
        auth: this.#auth.hmac,
        pathParams: [{ name: "taskId", value: request.taskId, schema: s.string() }],
        query: [
          { name: "reportType", value: request.reportType, schema: reportTypeSchema },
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
        success: { kind: "json", schema: listThingRegistrationTaskReportsResponseInternalSchema },
        errorFactory: ThingRegistrationTasks.ListThingRegistrationTaskReportsError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender List Thing Registration Tasks
   *
   * @remarks
   * List bulk thing provisioning tasks.
   *
   * Requires permission to access the ListThingRegistrationTasks action.
   *
   * @returns Success
   *
   * @throws {@link ThingRegistrationTasks.ListThingRegistrationTasksError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listThingRegistrationTasks(
    request: ThingRegistrationTasks.ListThingRegistrationTasksRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListThingRegistrationTasksResponse, ThingRegistrationTasks.ListThingRegistrationTasksError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/thing-registration-tasks"),
        auth: this.#auth.hmac,
        pathParams: [],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          {
            name: "status",
            value: request.status,
            schema: s.optional(s.lazy(() => statusAwsIoTThingRegistrationTasksApiSchema)),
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
        success: { kind: "json", schema: listThingRegistrationTasksResponseInternalSchema },
        errorFactory: ThingRegistrationTasks.ListThingRegistrationTasksError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Start Thing Registration Task
   *
   * @remarks
   * Creates a bulk thing provisioning task.
   *
   * Requires permission to access the StartThingRegistrationTask action.
   *
   * @returns Success
   *
   * @throws {@link ThingRegistrationTasks.StartThingRegistrationTaskError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  startThingRegistrationTask(
    request: ThingRegistrationTasks.StartThingRegistrationTaskRequest,
    options?: RequestOptions,
  ): ApiPromise<StartThingRegistrationTaskResponse, ThingRegistrationTasks.StartThingRegistrationTaskError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/thing-registration-tasks"),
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
        body: { kind: "json", value: request.body, schema: thingRegistrationTasksRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: startThingRegistrationTaskResponseInternalSchema },
        errorFactory: ThingRegistrationTasks.StartThingRegistrationTaskError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Stop Thing Registration Task
   *
   * @remarks
   * Cancels a bulk thing provisioning task.
   *
   * Requires permission to access the StopThingRegistrationTask action.
   *
   * @returns Success
   *
   * @throws {@link ThingRegistrationTasks.StopThingRegistrationTaskError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  stopThingRegistrationTask(
    request: ThingRegistrationTasks.StopThingRegistrationTaskRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ThingRegistrationTasks.StopThingRegistrationTaskError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/thing-registration-tasks/{taskId}/cancel"),
        auth: this.#auth.hmac,
        pathParams: [{ name: "taskId", value: request.taskId, schema: s.string() }],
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
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: ThingRegistrationTasks.StopThingRegistrationTaskError,
      },
      options,
    );
  }
}

export namespace ThingRegistrationTasks {
  export type DescribeThingRegistrationTaskRequest = {
    /** The task ID. */
    taskId: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const describeThingRegistrationTaskRequestSchema: Schema<DescribeThingRegistrationTaskRequest> =
    s.lazySchema(() =>
      s.object<DescribeThingRegistrationTaskRequest>({
        taskId: s.string().check(s.maxLength(40)),
        xAmzContentSha256: s.optional(s.string()),
        xAmzDate: s.optional(s.string()),
        xAmzAlgorithm: s.optional(s.string()),
        xAmzCredential: s.optional(s.string()),
        xAmzSecurityToken: s.optional(s.string()),
        xAmzSignature: s.optional(s.string()),
        xAmzSignedHeaders: s.optional(s.string()),
      }),
    );

  export class DescribeThingRegistrationTaskError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Declared<"error484", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeThingRegistrationTaskError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
      { on: 484, kind: "error484", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type ListThingRegistrationTaskReportsRequest = {
    /** The id of the task. */
    taskId: string;
    /** The type of task report. */
    reportType: ReportType;
    /**
     * To retrieve the next set of results, the <code>nextToken</code> value from a previous
     * response; otherwise <b>null</b> to receive the first set of results.
     */
    nextToken?: string;
    /** The maximum number of results to return per request. */
    maxResults?: number;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const listThingRegistrationTaskReportsRequestSchema: Schema<ListThingRegistrationTaskReportsRequest> =
    s.lazySchema(() =>
      s.object<ListThingRegistrationTaskReportsRequest>({
        taskId: s.string().check(s.maxLength(40)),
        reportType: reportTypeSchema,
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

  export class ListThingRegistrationTaskReportsError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListThingRegistrationTaskReportsError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type ListThingRegistrationTasksRequest = {
    /**
     * To retrieve the next set of results, the <code>nextToken</code> value from a previous
     * response; otherwise <b>null</b> to receive the first set of results.
     */
    nextToken?: string;
    /** The maximum number of results to return at one time. */
    maxResults?: number;
    /** The status of the bulk thing provisioning task. */
    status?: StatusAwsIoTThingRegistrationTasksApi;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const listThingRegistrationTasksRequestSchema: Schema<ListThingRegistrationTasksRequest> =
    s.lazySchema(() =>
      s.object<ListThingRegistrationTasksRequest>({
        nextToken: s.optional(s.string()),
        maxResults: s.optional(s.int().check(s.gte(1), s.lte(250))),
        status: s.optional(s.lazy(() => statusAwsIoTThingRegistrationTasksApiSchema)),
        xAmzContentSha256: s.optional(s.string()),
        xAmzDate: s.optional(s.string()),
        xAmzAlgorithm: s.optional(s.string()),
        xAmzCredential: s.optional(s.string()),
        xAmzSecurityToken: s.optional(s.string()),
        xAmzSignature: s.optional(s.string()),
        xAmzSignedHeaders: s.optional(s.string()),
      }),
    );

  export class ListThingRegistrationTasksError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListThingRegistrationTasksError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type StartThingRegistrationTaskRequest = {
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
    body: ThingRegistrationTasksRequest;
  };

  export class StartThingRegistrationTaskError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartThingRegistrationTaskError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type StopThingRegistrationTaskRequest = {
    /** The bulk thing provisioning task ID. */
    taskId: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const stopThingRegistrationTaskRequestSchema: Schema<StopThingRegistrationTaskRequest> =
    s.lazySchema(() =>
      s.object<StopThingRegistrationTaskRequest>({
        taskId: s.string().check(s.maxLength(40)),
        xAmzContentSha256: s.optional(s.string()),
        xAmzDate: s.optional(s.string()),
        xAmzAlgorithm: s.optional(s.string()),
        xAmzCredential: s.optional(s.string()),
        xAmzSecurityToken: s.optional(s.string()),
        xAmzSignature: s.optional(s.string()),
        xAmzSignedHeaders: s.optional(s.string()),
      }),
    );

  export class StopThingRegistrationTaskError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Declared<"error484", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<StopThingRegistrationTaskError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
      { on: 484, kind: "error484", decode: { kind: "json", schema: s.unknown() } },
    ];
  }
}
