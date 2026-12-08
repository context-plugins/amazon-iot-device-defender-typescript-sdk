import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  describeEventConfigurationsResponseSchema,
  type DescribeEventConfigurationsResponse,
} from "../models/describe-event-configurations-response.js";
import {
  eventConfigurationsRequestSchema,
  type EventConfigurationsRequest,
} from "../models/event-configurations-request.js";
import type { Servers } from "../servers.js";

export class EventConfigurationsApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Amazon IoT Device Defender Describe Event Configurations
   *
   * @remarks
   * Describes event configurations.
   *
   * Requires permission to access the DescribeEventConfigurations action.
   *
   * @returns Success
   *
   * @throws {@link EventConfigurationsApi.DescribeEventConfigurationsError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeEventConfigurations(
    request: EventConfigurationsApi.DescribeEventConfigurationsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    DescribeEventConfigurationsResponse,
    EventConfigurationsApi.DescribeEventConfigurationsError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/event-configurations"),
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
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeEventConfigurationsResponseSchema },
        errorFactory: EventConfigurationsApi.DescribeEventConfigurationsError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Update Event Configurations
   *
   * @remarks
   * Updates the event configurations.
   *
   * Requires permission to access the UpdateEventConfigurations action.
   *
   * @returns Success
   *
   * @throws {@link EventConfigurationsApi.UpdateEventConfigurationsError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateEventConfigurations(
    request: EventConfigurationsApi.UpdateEventConfigurationsRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, EventConfigurationsApi.UpdateEventConfigurationsError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/event-configurations"),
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
        body: { kind: "json", value: request.body, schema: eventConfigurationsRequestSchema },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: EventConfigurationsApi.UpdateEventConfigurationsError,
      },
      options,
    );
  }
}

export namespace EventConfigurationsApi {
  export type DescribeEventConfigurationsRequest = {
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export class DescribeEventConfigurationsError extends ApiError {
    declare readonly payload: Declared<"error480", unknown> | Declared<"error481", unknown> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeEventConfigurationsError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type UpdateEventConfigurationsRequest = {
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
    body: EventConfigurationsRequest;
  };

  export class UpdateEventConfigurationsError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateEventConfigurationsError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
    ];
  }
}
