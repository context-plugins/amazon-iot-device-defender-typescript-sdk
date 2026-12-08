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
  listV2LoggingLevelsResponseSchema,
  type ListV2LoggingLevelsResponse,
} from "../models/list-v2-logging-levels-response.js";
import { logTargetTypeSchema, type LogTargetType } from "../models/log-target-type.js";
import {
  v2LoggingLevelRequestSchema,
  type V2LoggingLevelRequest,
} from "../models/v2-logging-level-request.js";
import type { Servers } from "../servers.js";

export class V2LoggingLevel {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Amazon IoT Device Defender Delete V2 Logging Level
   *
   * @remarks
   * Deletes a logging level.
   *
   * Requires permission to access the DeleteV2LoggingLevel action.
   *
   * @returns Success
   *
   * @throws {@link V2LoggingLevel.DeleteV2LoggingLevelError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteV2LoggingLevel(
    request: V2LoggingLevel.DeleteV2LoggingLevelRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, V2LoggingLevel.DeleteV2LoggingLevelError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/v2LoggingLevel#targetType&targetName"),
        auth: this.#auth.hmac,
        pathParams: [],
        query: [
          { name: "targetType", value: request.targetType, schema: logTargetTypeSchema },
          { name: "targetName", value: request.targetName, schema: s.string() },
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
        errorFactory: V2LoggingLevel.DeleteV2LoggingLevelError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender List V2 Logging Levels
   *
   * @remarks
   * Lists logging levels.
   *
   * Requires permission to access the ListV2LoggingLevels action.
   *
   * @returns Success
   *
   * @throws {@link V2LoggingLevel.ListV2LoggingLevelsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listV2LoggingLevels(
    request: V2LoggingLevel.ListV2LoggingLevelsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListV2LoggingLevelsResponse, V2LoggingLevel.ListV2LoggingLevelsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2LoggingLevel"),
        auth: this.#auth.hmac,
        pathParams: [],
        query: [
          {
            name: "targetType",
            value: request.targetType,
            schema: s.optional(s.lazy(() => logTargetTypeSchema)),
          },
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
        success: { kind: "json", schema: listV2LoggingLevelsResponseSchema },
        errorFactory: V2LoggingLevel.ListV2LoggingLevelsError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Set V2 Logging Level
   *
   * @remarks
   * Sets the logging level.
   *
   * Requires permission to access the SetV2LoggingLevel action.
   *
   * @returns Success
   *
   * @throws {@link V2LoggingLevel.SetV2LoggingLevelError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  setV2LoggingLevel(
    request: V2LoggingLevel.SetV2LoggingLevelRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, V2LoggingLevel.SetV2LoggingLevelError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v2LoggingLevel"),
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
        body: { kind: "json", value: request.body, schema: v2LoggingLevelRequestSchema },
      },
      {
        success: { kind: "empty" },
        errorFactory: V2LoggingLevel.SetV2LoggingLevelError,
      },
      options,
    );
  }
}

export namespace V2LoggingLevel {
  export type DeleteV2LoggingLevelRequest = {
    /**
     * The type of resource for which you are configuring logging. Must be <code>THING_Group</code>.
     */
    targetType: LogTargetType;
    /** The name of the resource for which you are configuring logging. */
    targetName: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export class DeleteV2LoggingLevelError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteV2LoggingLevelError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type ListV2LoggingLevelsRequest = {
    /**
     * The type of resource for which you are configuring logging. Must be <code>THING_Group</code>.
     */
    targetType?: LogTargetType;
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

  export const listV2LoggingLevelsRequestSchema: Schema<ListV2LoggingLevelsRequest> = s.lazySchema(() =>
    s.object<ListV2LoggingLevelsRequest>({
      targetType: s.optional(s.lazy(() => logTargetTypeSchema)),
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

  export class ListV2LoggingLevelsError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListV2LoggingLevelsError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type SetV2LoggingLevelRequest = {
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
    body: V2LoggingLevelRequest;
  };

  export class SetV2LoggingLevelError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Declared<"error484", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<SetV2LoggingLevelError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
      { on: 484, kind: "error484", decode: { kind: "json", schema: s.unknown() } },
    ];
  }
}
