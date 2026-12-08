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
  createCustomMetricResponseInternalSchema,
  type CreateCustomMetricResponse,
} from "../models/create-custom-metric-response.js";
import {
  customMetricRequestUpdateCustomMetricInternalSchema,
  customMetricRequestUpdateCustomMetricSchema,
  type CustomMetricRequestUpdateCustomMetric,
} from "../models/custom-metric-request-update-custom-metric.js";
import {
  customMetricRequestInternalSchema,
  customMetricRequestSchema,
  type CustomMetricRequest,
} from "../models/custom-metric-request.js";
import {
  describeCustomMetricResponseInternalSchema,
  type DescribeCustomMetricResponse,
} from "../models/describe-custom-metric-response.js";
import {
  updateCustomMetricResponseInternalSchema,
  type UpdateCustomMetricResponse,
} from "../models/update-custom-metric-response.js";
import type { Servers } from "../servers.js";

export class CustomMetric {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Amazon IoT Device Defender Create Custom Metric
   *
   * @remarks
   * Use this API to define a Custom Metric published by your devices to Device Defender.
   *
   * Requires permission to access the CreateCustomMetric action.
   *
   * @returns Success
   *
   * @throws {@link CustomMetric.CreateCustomMetricError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createCustomMetric(
    request: CustomMetric.CreateCustomMetricRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateCustomMetricResponse, CustomMetric.CreateCustomMetricError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/custom-metric/{metricName}"),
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
        body: { kind: "json", value: request.body, schema: customMetricRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: createCustomMetricResponseInternalSchema },
        errorFactory: CustomMetric.CreateCustomMetricError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Delete Custom Metric
   *
   * @remarks
   * Deletes a Device Defender detect custom metric.
   *
   * Requires permission to access the DeleteCustomMetric action.
   *
   * Before you can delete a custom metric, you must first remove the custom metric from all
   * security profiles it's a part of. The security profile associated with the custom metric can be
   * found using the ListSecurityProfiles API with metricName set to your custom metric name.
   *
   * @returns Success
   *
   * @throws {@link CustomMetric.DeleteCustomMetricError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteCustomMetric(
    request: CustomMetric.DeleteCustomMetricRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, CustomMetric.DeleteCustomMetricError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/custom-metric/{metricName}"),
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
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: CustomMetric.DeleteCustomMetricError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Describe Custom Metric
   *
   * @remarks
   * Gets information about a Device Defender detect custom metric.
   *
   * Requires permission to access the DescribeCustomMetric action.
   *
   * @returns Success
   *
   * @throws {@link CustomMetric.DescribeCustomMetricError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeCustomMetric(
    request: CustomMetric.DescribeCustomMetricRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeCustomMetricResponse, CustomMetric.DescribeCustomMetricError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/custom-metric/{metricName}"),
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
        success: { kind: "json", schema: describeCustomMetricResponseInternalSchema },
        errorFactory: CustomMetric.DescribeCustomMetricError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Update Custom Metric
   *
   * @remarks
   * Updates a Device Defender detect custom metric.
   *
   * Requires permission to access the UpdateCustomMetric action.
   *
   * @returns Success
   *
   * @throws {@link CustomMetric.UpdateCustomMetricError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateCustomMetric(
    request: CustomMetric.UpdateCustomMetricRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateCustomMetricResponse, CustomMetric.UpdateCustomMetricError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/custom-metric/{metricName}"),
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
          schema: customMetricRequestUpdateCustomMetricInternalSchema,
        },
      },
      {
        success: { kind: "json", schema: updateCustomMetricResponseInternalSchema },
        errorFactory: CustomMetric.UpdateCustomMetricError,
      },
      options,
    );
  }
}

export namespace CustomMetric {
  export type CreateCustomMetricRequest = {
    /**
     * The name of the custom metric. This will be used in the metric report submitted from the
     * device/thing. The name can't begin with <code>aws:</code>. You can't change the name after
     * you define it.
     */
    metricName: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
    body: CustomMetricRequest;
  };

  export const createCustomMetricRequestSchema: Schema<CreateCustomMetricRequest> = s.lazySchema(() =>
    s.object<CreateCustomMetricRequest>({
      metricName: s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+")),
      xAmzContentSha256: s.optional(s.string()),
      xAmzDate: s.optional(s.string()),
      xAmzAlgorithm: s.optional(s.string()),
      xAmzCredential: s.optional(s.string()),
      xAmzSecurityToken: s.optional(s.string()),
      xAmzSignature: s.optional(s.string()),
      xAmzSignedHeaders: s.optional(s.string()),
      body: customMetricRequestSchema,
    }),
  );

  export class CreateCustomMetricError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Declared<"error484", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateCustomMetricError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
      { on: 484, kind: "error484", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type DeleteCustomMetricRequest = {
    /** The name of the custom metric. */
    metricName: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const deleteCustomMetricRequestSchema: Schema<DeleteCustomMetricRequest> = s.lazySchema(() =>
    s.object<DeleteCustomMetricRequest>({
      metricName: s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+")),
      xAmzContentSha256: s.optional(s.string()),
      xAmzDate: s.optional(s.string()),
      xAmzAlgorithm: s.optional(s.string()),
      xAmzCredential: s.optional(s.string()),
      xAmzSecurityToken: s.optional(s.string()),
      xAmzSignature: s.optional(s.string()),
      xAmzSignedHeaders: s.optional(s.string()),
    }),
  );

  export class DeleteCustomMetricError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteCustomMetricError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type DescribeCustomMetricRequest = {
    /** The name of the custom metric. */
    metricName: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const describeCustomMetricRequestSchema: Schema<DescribeCustomMetricRequest> = s.lazySchema(() =>
    s.object<DescribeCustomMetricRequest>({
      metricName: s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+")),
      xAmzContentSha256: s.optional(s.string()),
      xAmzDate: s.optional(s.string()),
      xAmzAlgorithm: s.optional(s.string()),
      xAmzCredential: s.optional(s.string()),
      xAmzSecurityToken: s.optional(s.string()),
      xAmzSignature: s.optional(s.string()),
      xAmzSignedHeaders: s.optional(s.string()),
    }),
  );

  export class DescribeCustomMetricError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeCustomMetricError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type UpdateCustomMetricRequest = {
    /** The name of the custom metric. Cannot be updated. */
    metricName: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
    body: CustomMetricRequestUpdateCustomMetric;
  };

  export const updateCustomMetricRequestSchema: Schema<UpdateCustomMetricRequest> = s.lazySchema(() =>
    s.object<UpdateCustomMetricRequest>({
      metricName: s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+")),
      xAmzContentSha256: s.optional(s.string()),
      xAmzDate: s.optional(s.string()),
      xAmzAlgorithm: s.optional(s.string()),
      xAmzCredential: s.optional(s.string()),
      xAmzSecurityToken: s.optional(s.string()),
      xAmzSignature: s.optional(s.string()),
      xAmzSignedHeaders: s.optional(s.string()),
      body: customMetricRequestUpdateCustomMetricSchema,
    }),
  );

  export class UpdateCustomMetricError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateCustomMetricError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
    ];
  }
}
