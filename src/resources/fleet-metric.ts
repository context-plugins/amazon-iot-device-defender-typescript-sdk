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
  createFleetMetricResponseInternalSchema,
  type CreateFleetMetricResponse,
} from "../models/create-fleet-metric-response.js";
import {
  describeFleetMetricResponseInternalSchema,
  type DescribeFleetMetricResponse,
} from "../models/describe-fleet-metric-response.js";
import {
  fleetMetricRequestUpdateFleetMetricInternalSchema,
  fleetMetricRequestUpdateFleetMetricSchema,
  type FleetMetricRequestUpdateFleetMetric,
} from "../models/fleet-metric-request-update-fleet-metric.js";
import {
  fleetMetricRequestInternalSchema,
  fleetMetricRequestSchema,
  type FleetMetricRequest,
} from "../models/fleet-metric-request.js";
import type { Servers } from "../servers.js";

export class FleetMetric {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Amazon IoT Device Defender Create Fleet Metric
   *
   * @remarks
   * Creates a fleet metric.
   *
   * Requires permission to access the CreateFleetMetric action.
   *
   * @returns Success
   *
   * @throws {@link FleetMetric.CreateFleetMetricError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createFleetMetric(
    request: FleetMetric.CreateFleetMetricRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateFleetMetricResponse, FleetMetric.CreateFleetMetricError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/fleet-metric/{metricName}"),
        auth: this.#auth.hmac,
        pathParams: [{ name: "metricName", value: request.metricName, schema: s.string() }],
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
        body: { kind: "json", value: request.body, schema: fleetMetricRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: createFleetMetricResponseInternalSchema },
        errorFactory: FleetMetric.CreateFleetMetricError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Delete Fleet Metric
   *
   * @remarks
   * Deletes the specified fleet metric. Returns successfully with no error if the deletion is
   * successful or you specify a fleet metric that doesn't exist.
   *
   * Requires permission to access the DeleteFleetMetric action.
   *
   * @returns Success
   *
   * @throws {@link FleetMetric.DeleteFleetMetricError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteFleetMetric(
    request: FleetMetric.DeleteFleetMetricRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, FleetMetric.DeleteFleetMetricError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/fleet-metric/{metricName}"),
        auth: this.#auth.hmac,
        pathParams: [{ name: "metricName", value: request.metricName, schema: s.string() }],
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
        success: { kind: "empty" },
        errorFactory: FleetMetric.DeleteFleetMetricError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Describe Fleet Metric
   *
   * @remarks
   * Gets information about the specified fleet metric.
   *
   * Requires permission to access the DescribeFleetMetric action.
   *
   * @returns Success
   *
   * @throws {@link FleetMetric.DescribeFleetMetricError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeFleetMetric(
    request: FleetMetric.DescribeFleetMetricRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeFleetMetricResponse, FleetMetric.DescribeFleetMetricError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/fleet-metric/{metricName}"),
        auth: this.#auth.hmac,
        pathParams: [{ name: "metricName", value: request.metricName, schema: s.string() }],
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
        success: { kind: "json", schema: describeFleetMetricResponseInternalSchema },
        errorFactory: FleetMetric.DescribeFleetMetricError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Update Fleet Metric
   *
   * @remarks
   * Updates the data for a fleet metric.
   *
   * Requires permission to access the UpdateFleetMetric action.
   *
   * @returns Success
   *
   * @throws {@link FleetMetric.UpdateFleetMetricError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateFleetMetric(
    request: FleetMetric.UpdateFleetMetricRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, FleetMetric.UpdateFleetMetricError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/fleet-metric/{metricName}"),
        auth: this.#auth.hmac,
        pathParams: [{ name: "metricName", value: request.metricName, schema: s.string() }],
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
          schema: fleetMetricRequestUpdateFleetMetricInternalSchema,
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: FleetMetric.UpdateFleetMetricError,
      },
      options,
    );
  }
}

export namespace FleetMetric {
  export type CreateFleetMetricRequest = {
    /** The name of the fleet metric to create. */
    metricName: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
    body: FleetMetricRequest;
  };

  export const createFleetMetricRequestSchema: Schema<CreateFleetMetricRequest> = s.lazySchema(() =>
    s.object<CreateFleetMetricRequest>({
      metricName: s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9_\\-\\.]+")),
      xAmzContentSha256: s.optional(s.string()),
      xAmzDate: s.optional(s.string()),
      xAmzAlgorithm: s.optional(s.string()),
      xAmzCredential: s.optional(s.string()),
      xAmzSecurityToken: s.optional(s.string()),
      xAmzSignature: s.optional(s.string()),
      xAmzSignedHeaders: s.optional(s.string()),
      body: fleetMetricRequestSchema,
    }),
  );

  export class CreateFleetMetricError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Declared<"error484", unknown>
      | Declared<"error485", unknown>
      | Declared<"error486", unknown>
      | Declared<"error487", unknown>
      | Declared<"error488", unknown>
      | Declared<"error489", unknown>
      | Declared<"error490", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateFleetMetricError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
      { on: 484, kind: "error484", decode: { kind: "json", schema: s.unknown() } },
      { on: 485, kind: "error485", decode: { kind: "json", schema: s.unknown() } },
      { on: 486, kind: "error486", decode: { kind: "json", schema: s.unknown() } },
      { on: 487, kind: "error487", decode: { kind: "json", schema: s.unknown() } },
      { on: 488, kind: "error488", decode: { kind: "json", schema: s.unknown() } },
      { on: 489, kind: "error489", decode: { kind: "json", schema: s.unknown() } },
      { on: 490, kind: "error490", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type DeleteFleetMetricRequest = {
    /** The name of the fleet metric to delete. */
    metricName: string;
    /** The expected version of the fleet metric to delete. */
    expectedVersion?: number;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const deleteFleetMetricRequestSchema: Schema<DeleteFleetMetricRequest> = s.lazySchema(() =>
    s.object<DeleteFleetMetricRequest>({
      metricName: s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9_\\-\\.]+")),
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

  export class DeleteFleetMetricError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Declared<"error484", unknown>
      | Declared<"error485", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteFleetMetricError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
      { on: 484, kind: "error484", decode: { kind: "json", schema: s.unknown() } },
      { on: 485, kind: "error485", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type DescribeFleetMetricRequest = {
    /** The name of the fleet metric to describe. */
    metricName: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const describeFleetMetricRequestSchema: Schema<DescribeFleetMetricRequest> = s.lazySchema(() =>
    s.object<DescribeFleetMetricRequest>({
      metricName: s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9_\\-\\.]+")),
      xAmzContentSha256: s.optional(s.string()),
      xAmzDate: s.optional(s.string()),
      xAmzAlgorithm: s.optional(s.string()),
      xAmzCredential: s.optional(s.string()),
      xAmzSecurityToken: s.optional(s.string()),
      xAmzSignature: s.optional(s.string()),
      xAmzSignedHeaders: s.optional(s.string()),
    }),
  );

  export class DescribeFleetMetricError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Declared<"error484", unknown>
      | Declared<"error485", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeFleetMetricError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
      { on: 484, kind: "error484", decode: { kind: "json", schema: s.unknown() } },
      { on: 485, kind: "error485", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type UpdateFleetMetricRequest = {
    /** The name of the fleet metric to update. */
    metricName: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
    body: FleetMetricRequestUpdateFleetMetric;
  };

  export const updateFleetMetricRequestSchema: Schema<UpdateFleetMetricRequest> = s.lazySchema(() =>
    s.object<UpdateFleetMetricRequest>({
      metricName: s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9_\\-\\.]+")),
      xAmzContentSha256: s.optional(s.string()),
      xAmzDate: s.optional(s.string()),
      xAmzAlgorithm: s.optional(s.string()),
      xAmzCredential: s.optional(s.string()),
      xAmzSecurityToken: s.optional(s.string()),
      xAmzSignature: s.optional(s.string()),
      xAmzSignedHeaders: s.optional(s.string()),
      body: fleetMetricRequestUpdateFleetMetricSchema,
    }),
  );

  export class UpdateFleetMetricError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Declared<"error484", unknown>
      | Declared<"error485", unknown>
      | Declared<"error486", unknown>
      | Declared<"error487", unknown>
      | Declared<"error488", unknown>
      | Declared<"error489", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateFleetMetricError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
      { on: 484, kind: "error484", decode: { kind: "json", schema: s.unknown() } },
      { on: 485, kind: "error485", decode: { kind: "json", schema: s.unknown() } },
      { on: 486, kind: "error486", decode: { kind: "json", schema: s.unknown() } },
      { on: 487, kind: "error487", decode: { kind: "json", schema: s.unknown() } },
      { on: 488, kind: "error488", decode: { kind: "json", schema: s.unknown() } },
      { on: 489, kind: "error489", decode: { kind: "json", schema: s.unknown() } },
    ];
  }
}
