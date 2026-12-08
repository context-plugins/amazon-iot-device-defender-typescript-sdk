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
  createThingTypeResponseInternalSchema,
  type CreateThingTypeResponse,
} from "../models/create-thing-type-response.js";
import {
  describeThingTypeResponseInternalSchema,
  type DescribeThingTypeResponse,
} from "../models/describe-thing-type-response.js";
import {
  listThingTypesResponseInternalSchema,
  type ListThingTypesResponse,
} from "../models/list-thing-types-response.js";
import {
  thingTypesDeprecateRequestSchema,
  type ThingTypesDeprecateRequest,
} from "../models/thing-types-deprecate-request.js";
import {
  thingTypesRequestInternalSchema,
  thingTypesRequestSchema,
  type ThingTypesRequest,
} from "../models/thing-types-request.js";
import type { Servers } from "../servers.js";

export class ThingTypes {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Amazon IoT Device Defender Create Thing Type
   *
   * @remarks
   * Creates a new thing type.
   *
   * Requires permission to access the CreateThingType action.
   *
   * @returns Success
   *
   * @throws {@link ThingTypes.CreateThingTypeError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createThingType(
    request: ThingTypes.CreateThingTypeRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateThingTypeResponse, ThingTypes.CreateThingTypeError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/thing-types/{thingTypeName}"),
        auth: this.#auth.hmac,
        pathParams: [{ name: "thingTypeName", value: request.thingTypeName, schema: s.string() }],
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
        body: { kind: "json", value: request.body, schema: thingTypesRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: createThingTypeResponseInternalSchema },
        errorFactory: ThingTypes.CreateThingTypeError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Delete Thing Type
   *
   * @remarks
   * Deletes the specified thing type. You cannot delete a thing type if it has things associated
   * with it. To delete a thing type, first mark it as deprecated by calling DeprecateThingType,
   * then remove any associated things by calling UpdateThing to change the thing type on any
   * associated thing, and finally use DeleteThingType to delete the thing type.
   *
   * Requires permission to access the DeleteThingType action.
   *
   * @returns Success
   *
   * @throws {@link ThingTypes.DeleteThingTypeError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteThingType(
    request: ThingTypes.DeleteThingTypeRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ThingTypes.DeleteThingTypeError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/thing-types/{thingTypeName}"),
        auth: this.#auth.hmac,
        pathParams: [{ name: "thingTypeName", value: request.thingTypeName, schema: s.string() }],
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
        errorFactory: ThingTypes.DeleteThingTypeError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Deprecate Thing Type
   *
   * @remarks
   * Deprecates a thing type. You can not associate new things with deprecated thing type.
   *
   * Requires permission to access the DeprecateThingType action.
   *
   * @returns Success
   *
   * @throws {@link ThingTypes.DeprecateThingTypeError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deprecateThingType(
    request: ThingTypes.DeprecateThingTypeRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ThingTypes.DeprecateThingTypeError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/thing-types/{thingTypeName}/deprecate"),
        auth: this.#auth.hmac,
        pathParams: [{ name: "thingTypeName", value: request.thingTypeName, schema: s.string() }],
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
        body: { kind: "json", value: request.body, schema: thingTypesDeprecateRequestSchema },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: ThingTypes.DeprecateThingTypeError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Describe Thing Type
   *
   * @remarks
   * Gets information about the specified thing type.
   *
   * Requires permission to access the DescribeThingType action.
   *
   * @returns Success
   *
   * @throws {@link ThingTypes.DescribeThingTypeError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeThingType(
    request: ThingTypes.DescribeThingTypeRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeThingTypeResponse, ThingTypes.DescribeThingTypeError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/thing-types/{thingTypeName}"),
        auth: this.#auth.hmac,
        pathParams: [{ name: "thingTypeName", value: request.thingTypeName, schema: s.string() }],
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
        success: { kind: "json", schema: describeThingTypeResponseInternalSchema },
        errorFactory: ThingTypes.DescribeThingTypeError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender List Thing Types
   *
   * @remarks
   * Lists the existing thing types.
   *
   * Requires permission to access the ListThingTypes action.
   *
   * @returns Success
   *
   * @throws {@link ThingTypes.ListThingTypesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listThingTypes(
    request: ThingTypes.ListThingTypesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListThingTypesResponse, ThingTypes.ListThingTypesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/thing-types"),
        auth: this.#auth.hmac,
        pathParams: [],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "thingTypeName", value: request.thingTypeName, schema: s.optional(s.string()) },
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
        success: { kind: "json", schema: listThingTypesResponseInternalSchema },
        errorFactory: ThingTypes.ListThingTypesError,
      },
      options,
    );
  }
}

export namespace ThingTypes {
  export type CreateThingTypeRequest = {
    /** The name of the thing type. */
    thingTypeName: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
    body: ThingTypesRequest;
  };

  export const createThingTypeRequestSchema: Schema<CreateThingTypeRequest> = s.lazySchema(() =>
    s.object<CreateThingTypeRequest>({
      thingTypeName: s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+")),
      xAmzContentSha256: s.optional(s.string()),
      xAmzDate: s.optional(s.string()),
      xAmzAlgorithm: s.optional(s.string()),
      xAmzCredential: s.optional(s.string()),
      xAmzSecurityToken: s.optional(s.string()),
      xAmzSignature: s.optional(s.string()),
      xAmzSignedHeaders: s.optional(s.string()),
      body: thingTypesRequestSchema,
    }),
  );

  export class CreateThingTypeError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Declared<"error484", unknown>
      | Declared<"error485", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateThingTypeError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
      { on: 484, kind: "error484", decode: { kind: "json", schema: s.unknown() } },
      { on: 485, kind: "error485", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type DeleteThingTypeRequest = {
    /** The name of the thing type. */
    thingTypeName: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const deleteThingTypeRequestSchema: Schema<DeleteThingTypeRequest> = s.lazySchema(() =>
    s.object<DeleteThingTypeRequest>({
      thingTypeName: s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+")),
      xAmzContentSha256: s.optional(s.string()),
      xAmzDate: s.optional(s.string()),
      xAmzAlgorithm: s.optional(s.string()),
      xAmzCredential: s.optional(s.string()),
      xAmzSecurityToken: s.optional(s.string()),
      xAmzSignature: s.optional(s.string()),
      xAmzSignedHeaders: s.optional(s.string()),
    }),
  );

  export class DeleteThingTypeError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Declared<"error484", unknown>
      | Declared<"error485", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteThingTypeError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
      { on: 484, kind: "error484", decode: { kind: "json", schema: s.unknown() } },
      { on: 485, kind: "error485", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type DeprecateThingTypeRequest = {
    /** The name of the thing type to deprecate. */
    thingTypeName: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
    body: ThingTypesDeprecateRequest;
  };

  export const deprecateThingTypeRequestSchema: Schema<DeprecateThingTypeRequest> = s.lazySchema(() =>
    s.object<DeprecateThingTypeRequest>({
      thingTypeName: s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+")),
      xAmzContentSha256: s.optional(s.string()),
      xAmzDate: s.optional(s.string()),
      xAmzAlgorithm: s.optional(s.string()),
      xAmzCredential: s.optional(s.string()),
      xAmzSecurityToken: s.optional(s.string()),
      xAmzSignature: s.optional(s.string()),
      xAmzSignedHeaders: s.optional(s.string()),
      body: thingTypesDeprecateRequestSchema,
    }),
  );

  export class DeprecateThingTypeError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Declared<"error484", unknown>
      | Declared<"error485", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeprecateThingTypeError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
      { on: 484, kind: "error484", decode: { kind: "json", schema: s.unknown() } },
      { on: 485, kind: "error485", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type DescribeThingTypeRequest = {
    /** The name of the thing type. */
    thingTypeName: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const describeThingTypeRequestSchema: Schema<DescribeThingTypeRequest> = s.lazySchema(() =>
    s.object<DescribeThingTypeRequest>({
      thingTypeName: s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+")),
      xAmzContentSha256: s.optional(s.string()),
      xAmzDate: s.optional(s.string()),
      xAmzAlgorithm: s.optional(s.string()),
      xAmzCredential: s.optional(s.string()),
      xAmzSecurityToken: s.optional(s.string()),
      xAmzSignature: s.optional(s.string()),
      xAmzSignedHeaders: s.optional(s.string()),
    }),
  );

  export class DescribeThingTypeError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Declared<"error484", unknown>
      | Declared<"error485", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeThingTypeError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
      { on: 484, kind: "error484", decode: { kind: "json", schema: s.unknown() } },
      { on: 485, kind: "error485", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type ListThingTypesRequest = {
    /**
     * To retrieve the next set of results, the <code>nextToken</code> value from a previous
     * response; otherwise <b>null</b> to receive the first set of results.
     */
    nextToken?: string;
    /** The maximum number of results to return in this operation. */
    maxResults?: number;
    /** The name of the thing type. */
    thingTypeName?: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const listThingTypesRequestSchema: Schema<ListThingTypesRequest> = s.lazySchema(() =>
    s.object<ListThingTypesRequest>({
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int().check(s.gte(1), s.lte(250))),
      thingTypeName: s.optional(
        s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+")),
      ),
      xAmzContentSha256: s.optional(s.string()),
      xAmzDate: s.optional(s.string()),
      xAmzAlgorithm: s.optional(s.string()),
      xAmzCredential: s.optional(s.string()),
      xAmzSecurityToken: s.optional(s.string()),
      xAmzSignature: s.optional(s.string()),
      xAmzSignedHeaders: s.optional(s.string()),
    }),
  );

  export class ListThingTypesError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Declared<"error484", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListThingTypesError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
      { on: 484, kind: "error484", decode: { kind: "json", schema: s.unknown() } },
    ];
  }
}
