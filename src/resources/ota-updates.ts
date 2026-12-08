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
  createOtaUpdateResponseInternalSchema,
  type CreateOtaUpdateResponse,
} from "../models/create-ota-update-response.js";
import {
  getOtaUpdateResponseInternalSchema,
  type GetOtaUpdateResponse,
} from "../models/get-ota-update-response.js";
import {
  listOtaUpdatesResponseInternalSchema,
  type ListOtaUpdatesResponse,
} from "../models/list-ota-updates-response.js";
import { otaUpdateStatusSchema, type OtaUpdateStatus } from "../models/ota-update-status.js";
import {
  otaUpdatesRequestInternalSchema,
  otaUpdatesRequestSchema,
  type OtaUpdatesRequest,
} from "../models/ota-updates-request.js";
import type { Servers } from "../servers.js";

export class OtaUpdates {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Amazon IoT Device Defender Create O T a Update
   *
   * @remarks
   * Creates an IoT OTA update on a target group of things or groups.
   *
   * Requires permission to access the CreateOTAUpdate action.
   *
   * @returns Success
   *
   * @throws {@link OtaUpdates.CreateOtaUpdateError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createOtaUpdate(
    request: OtaUpdates.CreateOtaUpdateRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateOtaUpdateResponse, OtaUpdates.CreateOtaUpdateError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/otaUpdates/{otaUpdateId}"),
        auth: this.#auth.hmac,
        pathParams: [{ name: "otaUpdateId", value: request.otaUpdateId, schema: s.string() }],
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
        body: { kind: "json", value: request.body, schema: otaUpdatesRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: createOtaUpdateResponseInternalSchema },
        errorFactory: OtaUpdates.CreateOtaUpdateError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Delete O T a Update
   *
   * @remarks
   * Delete an OTA update.
   *
   * Requires permission to access the DeleteOTAUpdate action.
   *
   * @returns Success
   *
   * @throws {@link OtaUpdates.DeleteOtaUpdateError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteOtaUpdate(
    request: OtaUpdates.DeleteOtaUpdateRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, OtaUpdates.DeleteOtaUpdateError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/otaUpdates/{otaUpdateId}"),
        auth: this.#auth.hmac,
        pathParams: [{ name: "otaUpdateId", value: request.otaUpdateId, schema: s.string() }],
        query: [
          { name: "deleteStream", value: request.deleteStream, schema: s.optional(s.boolean()) },
          { name: "forceDeleteAWSJob", value: request.forceDeleteAwsJob, schema: s.optional(s.boolean()) },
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
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: OtaUpdates.DeleteOtaUpdateError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Get O T a Update
   *
   * @remarks
   * Gets an OTA update.
   *
   * Requires permission to access the GetOTAUpdate action.
   *
   * @returns Success
   *
   * @throws {@link OtaUpdates.GetOtaUpdateError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getOtaUpdate(
    request: OtaUpdates.GetOtaUpdateRequest,
    options?: RequestOptions,
  ): ApiPromise<GetOtaUpdateResponse, OtaUpdates.GetOtaUpdateError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/otaUpdates/{otaUpdateId}"),
        auth: this.#auth.hmac,
        pathParams: [{ name: "otaUpdateId", value: request.otaUpdateId, schema: s.string() }],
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
        success: { kind: "json", schema: getOtaUpdateResponseInternalSchema },
        errorFactory: OtaUpdates.GetOtaUpdateError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender List O T a Updates
   *
   * @remarks
   * Lists OTA updates.
   *
   * Requires permission to access the ListOTAUpdates action.
   *
   * @returns Success
   *
   * @throws {@link OtaUpdates.ListOtaUpdatesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listOtaUpdates(
    request: OtaUpdates.ListOtaUpdatesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListOtaUpdatesResponse, OtaUpdates.ListOtaUpdatesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/otaUpdates"),
        auth: this.#auth.hmac,
        pathParams: [],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          {
            name: "otaUpdateStatus",
            value: request.otaUpdateStatus,
            schema: s.optional(s.lazy(() => otaUpdateStatusSchema)),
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
        success: { kind: "json", schema: listOtaUpdatesResponseInternalSchema },
        errorFactory: OtaUpdates.ListOtaUpdatesError,
      },
      options,
    );
  }
}

export namespace OtaUpdates {
  export type CreateOtaUpdateRequest = {
    /** The ID of the OTA update to be created. */
    otaUpdateId: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
    body: OtaUpdatesRequest;
  };

  export const createOtaUpdateRequestSchema: Schema<CreateOtaUpdateRequest> = s.lazySchema(() =>
    s.object<CreateOtaUpdateRequest>({
      otaUpdateId: s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9_-]+")),
      xAmzContentSha256: s.optional(s.string()),
      xAmzDate: s.optional(s.string()),
      xAmzAlgorithm: s.optional(s.string()),
      xAmzCredential: s.optional(s.string()),
      xAmzSecurityToken: s.optional(s.string()),
      xAmzSignature: s.optional(s.string()),
      xAmzSignedHeaders: s.optional(s.string()),
      body: otaUpdatesRequestSchema,
    }),
  );

  export class CreateOtaUpdateError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Declared<"error484", unknown>
      | Declared<"error485", unknown>
      | Declared<"error486", unknown>
      | Declared<"error487", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateOtaUpdateError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
      { on: 484, kind: "error484", decode: { kind: "json", schema: s.unknown() } },
      { on: 485, kind: "error485", decode: { kind: "json", schema: s.unknown() } },
      { on: 486, kind: "error486", decode: { kind: "json", schema: s.unknown() } },
      { on: 487, kind: "error487", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type DeleteOtaUpdateRequest = {
    /** The ID of the OTA update to delete. */
    otaUpdateId: string;
    /**
     * When true, the stream created by the OTAUpdate process is deleted when the OTA update is
     * deleted. Ignored if the stream specified in the OTAUpdate is supplied by the user.
     */
    deleteStream?: boolean;
    /**
     * When true, deletes the IoT job created by the OTAUpdate process even if it is "IN_PROGRESS".
     * Otherwise, if the job is not in a terminal state ("COMPLETED" or "CANCELED") an exception
     * will occur. The default is false.
     */
    forceDeleteAwsJob?: boolean;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const deleteOtaUpdateRequestSchema: Schema<DeleteOtaUpdateRequest> = s.lazySchema(() =>
    s.object<DeleteOtaUpdateRequest>({
      otaUpdateId: s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9_-]+")),
      deleteStream: s.optional(s.boolean()),
      forceDeleteAwsJob: s.optional(s.boolean()),
      xAmzContentSha256: s.optional(s.string()),
      xAmzDate: s.optional(s.string()),
      xAmzAlgorithm: s.optional(s.string()),
      xAmzCredential: s.optional(s.string()),
      xAmzSecurityToken: s.optional(s.string()),
      xAmzSignature: s.optional(s.string()),
      xAmzSignedHeaders: s.optional(s.string()),
    }),
  );

  export class DeleteOtaUpdateError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Declared<"error484", unknown>
      | Declared<"error485", unknown>
      | Declared<"error486", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteOtaUpdateError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
      { on: 484, kind: "error484", decode: { kind: "json", schema: s.unknown() } },
      { on: 485, kind: "error485", decode: { kind: "json", schema: s.unknown() } },
      { on: 486, kind: "error486", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type GetOtaUpdateRequest = {
    /** The OTA update ID. */
    otaUpdateId: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const getOtaUpdateRequestSchema: Schema<GetOtaUpdateRequest> = s.lazySchema(() =>
    s.object<GetOtaUpdateRequest>({
      otaUpdateId: s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9_-]+")),
      xAmzContentSha256: s.optional(s.string()),
      xAmzDate: s.optional(s.string()),
      xAmzAlgorithm: s.optional(s.string()),
      xAmzCredential: s.optional(s.string()),
      xAmzSecurityToken: s.optional(s.string()),
      xAmzSignature: s.optional(s.string()),
      xAmzSignedHeaders: s.optional(s.string()),
    }),
  );

  export class GetOtaUpdateError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Declared<"error484", unknown>
      | Declared<"error485", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetOtaUpdateError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
      { on: 484, kind: "error484", decode: { kind: "json", schema: s.unknown() } },
      { on: 485, kind: "error485", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type ListOtaUpdatesRequest = {
    /** The maximum number of results to return at one time. */
    maxResults?: number;
    /** A token used to retrieve the next set of results. */
    nextToken?: string;
    /** The OTA update job status. */
    otaUpdateStatus?: OtaUpdateStatus;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const listOtaUpdatesRequestSchema: Schema<ListOtaUpdatesRequest> = s.lazySchema(() =>
    s.object<ListOtaUpdatesRequest>({
      maxResults: s.optional(s.int().check(s.gte(1), s.lte(250))),
      nextToken: s.optional(s.string()),
      otaUpdateStatus: s.optional(s.lazy(() => otaUpdateStatusSchema)),
      xAmzContentSha256: s.optional(s.string()),
      xAmzDate: s.optional(s.string()),
      xAmzAlgorithm: s.optional(s.string()),
      xAmzCredential: s.optional(s.string()),
      xAmzSecurityToken: s.optional(s.string()),
      xAmzSignature: s.optional(s.string()),
      xAmzSignedHeaders: s.optional(s.string()),
    }),
  );

  export class ListOtaUpdatesError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Declared<"error484", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListOtaUpdatesError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
      { on: 484, kind: "error484", decode: { kind: "json", schema: s.unknown() } },
    ];
  }
}
