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
  createTopicRuleDestinationResponseInternalSchema,
  type CreateTopicRuleDestinationResponse,
} from "../models/create-topic-rule-destination-response.js";
import {
  destinationsRequestUpdateTopicRuleDestinationSchema,
  type DestinationsRequestUpdateTopicRuleDestination,
} from "../models/destinations-request-update-topic-rule-destination.js";
import {
  destinationsRequestInternalSchema,
  type DestinationsRequest,
} from "../models/destinations-request.js";
import {
  getTopicRuleDestinationResponseInternalSchema,
  type GetTopicRuleDestinationResponse,
} from "../models/get-topic-rule-destination-response.js";
import {
  listTopicRuleDestinationsResponseInternalSchema,
  type ListTopicRuleDestinationsResponse,
} from "../models/list-topic-rule-destinations-response.js";
import type { Servers } from "../servers.js";

export class Destinations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Amazon IoT Device Defender Create Topic Rule Destination
   *
   * @remarks
   * Creates a topic rule destination. The destination must be confirmed prior to use.
   *
   * Requires permission to access the CreateTopicRuleDestination action.
   *
   * @returns Success
   *
   * @throws {@link Destinations.CreateTopicRuleDestinationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createTopicRuleDestination(
    request: Destinations.CreateTopicRuleDestinationRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateTopicRuleDestinationResponse, Destinations.CreateTopicRuleDestinationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/destinations"),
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
        body: { kind: "json", value: request.body, schema: destinationsRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: createTopicRuleDestinationResponseInternalSchema },
        errorFactory: Destinations.CreateTopicRuleDestinationError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Delete Topic Rule Destination
   *
   * @remarks
   * Deletes a topic rule destination.
   *
   * Requires permission to access the DeleteTopicRuleDestination action.
   *
   * @returns Success
   *
   * @throws {@link Destinations.DeleteTopicRuleDestinationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteTopicRuleDestination(
    request: Destinations.DeleteTopicRuleDestinationRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Destinations.DeleteTopicRuleDestinationError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/destinations/{arn}"),
        auth: this.#auth.hmac,
        pathParams: [{ name: "arn", value: request.arn, schema: s.string() }],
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
        errorFactory: Destinations.DeleteTopicRuleDestinationError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Get Topic Rule Destination
   *
   * @remarks
   * Gets information about a topic rule destination.
   *
   * Requires permission to access the GetTopicRuleDestination action.
   *
   * @returns Success
   *
   * @throws {@link Destinations.GetTopicRuleDestinationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getTopicRuleDestination(
    request: Destinations.GetTopicRuleDestinationRequest,
    options?: RequestOptions,
  ): ApiPromise<GetTopicRuleDestinationResponse, Destinations.GetTopicRuleDestinationError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/destinations/{arn}"),
        auth: this.#auth.hmac,
        pathParams: [{ name: "arn", value: request.arn, schema: s.string() }],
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
        success: { kind: "json", schema: getTopicRuleDestinationResponseInternalSchema },
        errorFactory: Destinations.GetTopicRuleDestinationError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender List Topic Rule Destinations
   *
   * @remarks
   * Lists all the topic rule destinations in your Amazon Web Services account.
   *
   * Requires permission to access the ListTopicRuleDestinations action.
   *
   * @returns Success
   *
   * @throws {@link Destinations.ListTopicRuleDestinationsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listTopicRuleDestinations(
    request: Destinations.ListTopicRuleDestinationsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListTopicRuleDestinationsResponse, Destinations.ListTopicRuleDestinationsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/destinations"),
        auth: this.#auth.hmac,
        pathParams: [],
        query: [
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
        success: { kind: "json", schema: listTopicRuleDestinationsResponseInternalSchema },
        errorFactory: Destinations.ListTopicRuleDestinationsError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Update Topic Rule Destination
   *
   * @remarks
   * Updates a topic rule destination. You use this to change the status, endpoint URL, or
   * confirmation URL of the destination.
   *
   * Requires permission to access the UpdateTopicRuleDestination action.
   *
   * @returns Success
   *
   * @throws {@link Destinations.UpdateTopicRuleDestinationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateTopicRuleDestination(
    request: Destinations.UpdateTopicRuleDestinationRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Destinations.UpdateTopicRuleDestinationError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/destinations"),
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
        body: {
          kind: "json",
          value: request.body,
          schema: destinationsRequestUpdateTopicRuleDestinationSchema,
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Destinations.UpdateTopicRuleDestinationError,
      },
      options,
    );
  }
}

export namespace Destinations {
  export type CreateTopicRuleDestinationRequest = {
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
    body: DestinationsRequest;
  };

  export class CreateTopicRuleDestinationError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Declared<"error484", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateTopicRuleDestinationError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
      { on: 484, kind: "error484", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type DeleteTopicRuleDestinationRequest = {
    /** The ARN of the topic rule destination to delete. */
    arn: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export class DeleteTopicRuleDestinationError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Declared<"error484", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteTopicRuleDestinationError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
      { on: 484, kind: "error484", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type GetTopicRuleDestinationRequest = {
    /** The ARN of the topic rule destination. */
    arn: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export class GetTopicRuleDestinationError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetTopicRuleDestinationError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type ListTopicRuleDestinationsRequest = {
    /** The maximum number of results to return at one time. */
    maxResults?: number;
    /**
     * To retrieve the next set of results, the <code>nextToken</code> value from a previous
     * response; otherwise <b>null</b> to receive the first set of results.
     */
    nextToken?: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const listTopicRuleDestinationsRequestSchema: Schema<ListTopicRuleDestinationsRequest> =
    s.lazySchema(() =>
      s.object<ListTopicRuleDestinationsRequest>({
        maxResults: s.optional(s.int().check(s.gte(1), s.lte(1000))),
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

  export class ListTopicRuleDestinationsError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListTopicRuleDestinationsError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type UpdateTopicRuleDestinationRequest = {
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
    body: DestinationsRequestUpdateTopicRuleDestination;
  };

  export class UpdateTopicRuleDestinationError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Declared<"error484", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateTopicRuleDestinationError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
      { on: 484, kind: "error484", decode: { kind: "json", schema: s.unknown() } },
    ];
  }
}
