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
  describeDetectMitigationActionsTaskResponseInternalSchema,
  type DescribeDetectMitigationActionsTaskResponse,
} from "../models/describe-detect-mitigation-actions-task-response.js";
import {
  detectMitigationactionsTasksRequestInternalSchema,
  detectMitigationactionsTasksRequestSchema,
  type DetectMitigationactionsTasksRequest,
} from "../models/detect-mitigationactions-tasks-request.js";
import {
  listDetectMitigationActionsExecutionsResponseInternalSchema,
  type ListDetectMitigationActionsExecutionsResponse,
} from "../models/list-detect-mitigation-actions-executions-response.js";
import {
  listDetectMitigationActionsTasksResponseInternalSchema,
  type ListDetectMitigationActionsTasksResponse,
} from "../models/list-detect-mitigation-actions-tasks-response.js";
import {
  startDetectMitigationActionsTaskResponseInternalSchema,
  type StartDetectMitigationActionsTaskResponse,
} from "../models/start-detect-mitigation-actions-task-response.js";
import type { Servers } from "../servers.js";

export class Detect {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Amazon IoT Device Defender Cancel Detect Mitigation Actions Task
   *
   * @remarks
   * Cancels a Device Defender ML Detect mitigation action.
   *
   * Requires permission to access the CancelDetectMitigationActionsTask action.
   *
   * @returns Success
   *
   * @throws {@link Detect.CancelDetectMitigationActionsTaskError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  cancelDetectMitigationActionsTask(
    request: Detect.CancelDetectMitigationActionsTaskRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Detect.CancelDetectMitigationActionsTaskError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/detect/mitigationactions/tasks/{taskId}/cancel"),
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
        errorFactory: Detect.CancelDetectMitigationActionsTaskError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Describe Detect Mitigation Actions Task
   *
   * @remarks
   * Gets information about a Device Defender ML Detect mitigation action.
   *
   * Requires permission to access the DescribeDetectMitigationActionsTask action.
   *
   * @returns Success
   *
   * @throws {@link Detect.DescribeDetectMitigationActionsTaskError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeDetectMitigationActionsTask(
    request: Detect.DescribeDetectMitigationActionsTaskRequest,
    options?: RequestOptions,
  ): ApiPromise<
    DescribeDetectMitigationActionsTaskResponse,
    Detect.DescribeDetectMitigationActionsTaskError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/detect/mitigationactions/tasks/{taskId}"),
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
        success: { kind: "json", schema: describeDetectMitigationActionsTaskResponseInternalSchema },
        errorFactory: Detect.DescribeDetectMitigationActionsTaskError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender List Detect Mitigation Actions Executions
   *
   * @remarks
   * Lists mitigation actions executions for a Device Defender ML Detect Security Profile.
   *
   * Requires permission to access the ListDetectMitigationActionsExecutions action.
   *
   * @returns Success
   *
   * @throws {@link Detect.ListDetectMitigationActionsExecutionsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listDetectMitigationActionsExecutions(
    request: Detect.ListDetectMitigationActionsExecutionsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    ListDetectMitigationActionsExecutionsResponse,
    Detect.ListDetectMitigationActionsExecutionsError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/detect/mitigationactions/executions"),
        auth: this.#auth.hmac,
        pathParams: [],
        query: [
          { name: "taskId", value: request.taskId, schema: s.optional(s.string()) },
          { name: "violationId", value: request.violationId, schema: s.optional(s.string()) },
          { name: "thingName", value: request.thingName, schema: s.optional(s.string()) },
          { name: "startTime", value: request.startTime, schema: s.optional(s.dateTime()) },
          { name: "endTime", value: request.endTime, schema: s.optional(s.dateTime()) },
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
        success: { kind: "json", schema: listDetectMitigationActionsExecutionsResponseInternalSchema },
        errorFactory: Detect.ListDetectMitigationActionsExecutionsError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender List Detect Mitigation Actions Tasks
   *
   * @remarks
   * List of Device Defender ML Detect mitigation actions tasks.
   *
   * Requires permission to access the ListDetectMitigationActionsTasks action.
   *
   * @returns Success
   *
   * @throws {@link Detect.ListDetectMitigationActionsTasksError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listDetectMitigationActionsTasks(
    request: Detect.ListDetectMitigationActionsTasksRequest,
    options?: RequestOptions,
  ): ApiPromise<ListDetectMitigationActionsTasksResponse, Detect.ListDetectMitigationActionsTasksError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/detect/mitigationactions/tasks#startTime&endTime"),
        auth: this.#auth.hmac,
        pathParams: [],
        query: [
          { name: "startTime", value: request.startTime, schema: s.dateTime() },
          { name: "endTime", value: request.endTime, schema: s.dateTime() },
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
        success: { kind: "json", schema: listDetectMitigationActionsTasksResponseInternalSchema },
        errorFactory: Detect.ListDetectMitigationActionsTasksError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Start Detect Mitigation Actions Task
   *
   * @remarks
   * Starts a Device Defender ML Detect mitigation actions task.
   *
   * Requires permission to access the StartDetectMitigationActionsTask action.
   *
   * @returns Success
   *
   * @throws {@link Detect.StartDetectMitigationActionsTaskError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  startDetectMitigationActionsTask(
    request: Detect.StartDetectMitigationActionsTaskRequest,
    options?: RequestOptions,
  ): ApiPromise<StartDetectMitigationActionsTaskResponse, Detect.StartDetectMitigationActionsTaskError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/detect/mitigationactions/tasks/{taskId}"),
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
        body: {
          kind: "json",
          value: request.body,
          schema: detectMitigationactionsTasksRequestInternalSchema,
        },
      },
      {
        success: { kind: "json", schema: startDetectMitigationActionsTaskResponseInternalSchema },
        errorFactory: Detect.StartDetectMitigationActionsTaskError,
      },
      options,
    );
  }
}

export namespace Detect {
  export type CancelDetectMitigationActionsTaskRequest = {
    /** The unique identifier of the task. */
    taskId: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const cancelDetectMitigationActionsTaskRequestSchema: Schema<CancelDetectMitigationActionsTaskRequest> =
    s.lazySchema(() =>
      s.object<CancelDetectMitigationActionsTaskRequest>({
        taskId: s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9_-]+")),
        xAmzContentSha256: s.optional(s.string()),
        xAmzDate: s.optional(s.string()),
        xAmzAlgorithm: s.optional(s.string()),
        xAmzCredential: s.optional(s.string()),
        xAmzSecurityToken: s.optional(s.string()),
        xAmzSignature: s.optional(s.string()),
        xAmzSignedHeaders: s.optional(s.string()),
      }),
    );

  export class CancelDetectMitigationActionsTaskError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<CancelDetectMitigationActionsTaskError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type DescribeDetectMitigationActionsTaskRequest = {
    /** The unique identifier of the task. */
    taskId: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const describeDetectMitigationActionsTaskRequestSchema: Schema<DescribeDetectMitigationActionsTaskRequest> =
    s.lazySchema(() =>
      s.object<DescribeDetectMitigationActionsTaskRequest>({
        taskId: s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9_-]+")),
        xAmzContentSha256: s.optional(s.string()),
        xAmzDate: s.optional(s.string()),
        xAmzAlgorithm: s.optional(s.string()),
        xAmzCredential: s.optional(s.string()),
        xAmzSecurityToken: s.optional(s.string()),
        xAmzSignature: s.optional(s.string()),
        xAmzSignedHeaders: s.optional(s.string()),
      }),
    );

  export class DescribeDetectMitigationActionsTaskError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeDetectMitigationActionsTaskError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type ListDetectMitigationActionsExecutionsRequest = {
    /** The unique identifier of the task. */
    taskId?: string;
    /** The unique identifier of the violation. */
    violationId?: string;
    /** The name of the thing whose mitigation actions are listed. */
    thingName?: string;
    /**
     * A filter to limit results to those found after the specified time. You must specify either
     * the startTime and endTime or the taskId, but not both.
     */
    startTime?: Date;
    /**
     * The end of the time period for which ML Detect mitigation actions executions are returned.
     */
    endTime?: Date;
    /** The maximum number of results to return at one time. The default is 25. */
    maxResults?: number;
    /** The token for the next set of results. */
    nextToken?: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const listDetectMitigationActionsExecutionsRequestSchema: Schema<ListDetectMitigationActionsExecutionsRequest> =
    s.lazySchema(() =>
      s.object<ListDetectMitigationActionsExecutionsRequest>({
        taskId: s.optional(s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9_-]+"))),
        violationId: s.optional(
          s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9\\-]+")),
        ),
        thingName: s.optional(s.string().check(s.minLength(1), s.maxLength(128))),
        startTime: s.optional(s.dateTime()),
        endTime: s.optional(s.dateTime()),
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

  export class ListDetectMitigationActionsExecutionsError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListDetectMitigationActionsExecutionsError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type ListDetectMitigationActionsTasksRequest = {
    /**
     * A filter to limit results to those found after the specified time. You must specify either
     * the startTime and endTime or the taskId, but not both.
     */
    startTime: Date;
    /** The end of the time period for which ML Detect mitigation actions tasks are returned. */
    endTime: Date;
    /** The maximum number of results to return at one time. The default is 25. */
    maxResults?: number;
    /** The token for the next set of results. */
    nextToken?: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const listDetectMitigationActionsTasksRequestSchema: Schema<ListDetectMitigationActionsTasksRequest> =
    s.lazySchema(() =>
      s.object<ListDetectMitigationActionsTasksRequest>({
        startTime: s.dateTime(),
        endTime: s.dateTime(),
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

  export class ListDetectMitigationActionsTasksError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListDetectMitigationActionsTasksError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type StartDetectMitigationActionsTaskRequest = {
    /** The unique identifier of the task. */
    taskId: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
    body: DetectMitigationactionsTasksRequest;
  };

  export const startDetectMitigationActionsTaskRequestSchema: Schema<StartDetectMitigationActionsTaskRequest> =
    s.lazySchema(() =>
      s.object<StartDetectMitigationActionsTaskRequest>({
        taskId: s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9_-]+")),
        xAmzContentSha256: s.optional(s.string()),
        xAmzDate: s.optional(s.string()),
        xAmzAlgorithm: s.optional(s.string()),
        xAmzCredential: s.optional(s.string()),
        xAmzSecurityToken: s.optional(s.string()),
        xAmzSignature: s.optional(s.string()),
        xAmzSignedHeaders: s.optional(s.string()),
        body: detectMitigationactionsTasksRequestSchema,
      }),
    );

  export class StartDetectMitigationActionsTaskError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Declared<"error484", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartDetectMitigationActionsTaskError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
      { on: 484, kind: "error484", decode: { kind: "json", schema: s.unknown() } },
    ];
  }
}
