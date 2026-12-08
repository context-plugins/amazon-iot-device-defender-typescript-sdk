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
  authorizerRequestUpdateAuthorizerInternalSchema,
  authorizerRequestUpdateAuthorizerSchema,
  type AuthorizerRequestUpdateAuthorizer,
} from "../models/authorizer-request-update-authorizer.js";
import {
  authorizerRequestInternalSchema,
  authorizerRequestSchema,
  type AuthorizerRequest,
} from "../models/authorizer-request.js";
import {
  authorizerTestRequestInternalSchema,
  authorizerTestRequestSchema,
  type AuthorizerTestRequest,
} from "../models/authorizer-test-request.js";
import {
  createAuthorizerResponseInternalSchema,
  type CreateAuthorizerResponse,
} from "../models/create-authorizer-response.js";
import {
  describeAuthorizerResponseInternalSchema,
  type DescribeAuthorizerResponse,
} from "../models/describe-authorizer-response.js";
import {
  testInvokeAuthorizerResponseInternalSchema,
  type TestInvokeAuthorizerResponse,
} from "../models/test-invoke-authorizer-response.js";
import {
  updateAuthorizerResponseInternalSchema,
  type UpdateAuthorizerResponse,
} from "../models/update-authorizer-response.js";
import type { Servers } from "../servers.js";

export class Authorizer {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Amazon IoT Device Defender Create Authorizer
   *
   * @remarks
   * Creates an authorizer.
   *
   * Requires permission to access the CreateAuthorizer action.
   *
   * @returns Success
   *
   * @throws {@link Authorizer.CreateAuthorizerError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createAuthorizer(
    request: Authorizer.CreateAuthorizerRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateAuthorizerResponse, Authorizer.CreateAuthorizerError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/authorizer/{authorizerName}"),
        auth: this.#auth.hmac,
        pathParams: [{ name: "authorizerName", value: request.authorizerName, schema: s.string() }],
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
        body: { kind: "json", value: request.body, schema: authorizerRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: createAuthorizerResponseInternalSchema },
        errorFactory: Authorizer.CreateAuthorizerError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Delete Authorizer
   *
   * @remarks
   * Deletes an authorizer.
   *
   * Requires permission to access the DeleteAuthorizer action.
   *
   * @returns Success
   *
   * @throws {@link Authorizer.DeleteAuthorizerError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteAuthorizer(
    request: Authorizer.DeleteAuthorizerRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Authorizer.DeleteAuthorizerError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/authorizer/{authorizerName}"),
        auth: this.#auth.hmac,
        pathParams: [{ name: "authorizerName", value: request.authorizerName, schema: s.string() }],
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
        errorFactory: Authorizer.DeleteAuthorizerError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Describe Authorizer
   *
   * @remarks
   * Describes an authorizer.
   *
   * Requires permission to access the DescribeAuthorizer action.
   *
   * @returns Success
   *
   * @throws {@link Authorizer.DescribeAuthorizerError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeAuthorizer(
    request: Authorizer.DescribeAuthorizerRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeAuthorizerResponse, Authorizer.DescribeAuthorizerError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/authorizer/{authorizerName}"),
        auth: this.#auth.hmac,
        pathParams: [{ name: "authorizerName", value: request.authorizerName, schema: s.string() }],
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
        success: { kind: "json", schema: describeAuthorizerResponseInternalSchema },
        errorFactory: Authorizer.DescribeAuthorizerError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Test Invoke Authorizer
   *
   * @remarks
   * Tests a custom authorization behavior by invoking a specified custom authorizer. Use this to
   * test and debug the custom authorization behavior of devices that connect to the IoT device
   * gateway.
   *
   * Requires permission to access the TestInvokeAuthorizer action.
   *
   * @returns Success
   *
   * @throws {@link Authorizer.TestInvokeAuthorizerError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  testInvokeAuthorizer(
    request: Authorizer.TestInvokeAuthorizerRequest,
    options?: RequestOptions,
  ): ApiPromise<TestInvokeAuthorizerResponse, Authorizer.TestInvokeAuthorizerError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/authorizer/{authorizerName}/test"),
        auth: this.#auth.hmac,
        pathParams: [{ name: "authorizerName", value: request.authorizerName, schema: s.string() }],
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
        body: { kind: "json", value: request.body, schema: authorizerTestRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: testInvokeAuthorizerResponseInternalSchema },
        errorFactory: Authorizer.TestInvokeAuthorizerError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Update Authorizer
   *
   * @remarks
   * Updates an authorizer.
   *
   * Requires permission to access the UpdateAuthorizer action.
   *
   * @returns Success
   *
   * @throws {@link Authorizer.UpdateAuthorizerError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateAuthorizer(
    request: Authorizer.UpdateAuthorizerRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateAuthorizerResponse, Authorizer.UpdateAuthorizerError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/authorizer/{authorizerName}"),
        auth: this.#auth.hmac,
        pathParams: [{ name: "authorizerName", value: request.authorizerName, schema: s.string() }],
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
        body: { kind: "json", value: request.body, schema: authorizerRequestUpdateAuthorizerInternalSchema },
      },
      {
        success: { kind: "json", schema: updateAuthorizerResponseInternalSchema },
        errorFactory: Authorizer.UpdateAuthorizerError,
      },
      options,
    );
  }
}

export namespace Authorizer {
  export type CreateAuthorizerRequest = {
    /** The authorizer name. */
    authorizerName: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
    body: AuthorizerRequest;
  };

  export const createAuthorizerRequestSchema: Schema<CreateAuthorizerRequest> = s.lazySchema(() =>
    s.object<CreateAuthorizerRequest>({
      authorizerName: s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[\\w=,@-]+")),
      xAmzContentSha256: s.optional(s.string()),
      xAmzDate: s.optional(s.string()),
      xAmzAlgorithm: s.optional(s.string()),
      xAmzCredential: s.optional(s.string()),
      xAmzSecurityToken: s.optional(s.string()),
      xAmzSignature: s.optional(s.string()),
      xAmzSignedHeaders: s.optional(s.string()),
      body: authorizerRequestSchema,
    }),
  );

  export class CreateAuthorizerError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Declared<"error484", unknown>
      | Declared<"error485", unknown>
      | Declared<"error486", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateAuthorizerError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
      { on: 484, kind: "error484", decode: { kind: "json", schema: s.unknown() } },
      { on: 485, kind: "error485", decode: { kind: "json", schema: s.unknown() } },
      { on: 486, kind: "error486", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type DeleteAuthorizerRequest = {
    /** The name of the authorizer to delete. */
    authorizerName: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const deleteAuthorizerRequestSchema: Schema<DeleteAuthorizerRequest> = s.lazySchema(() =>
    s.object<DeleteAuthorizerRequest>({
      authorizerName: s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[\\w=,@-]+")),
      xAmzContentSha256: s.optional(s.string()),
      xAmzDate: s.optional(s.string()),
      xAmzAlgorithm: s.optional(s.string()),
      xAmzCredential: s.optional(s.string()),
      xAmzSecurityToken: s.optional(s.string()),
      xAmzSignature: s.optional(s.string()),
      xAmzSignedHeaders: s.optional(s.string()),
    }),
  );

  export class DeleteAuthorizerError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Declared<"error484", unknown>
      | Declared<"error485", unknown>
      | Declared<"error486", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteAuthorizerError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
      { on: 484, kind: "error484", decode: { kind: "json", schema: s.unknown() } },
      { on: 485, kind: "error485", decode: { kind: "json", schema: s.unknown() } },
      { on: 486, kind: "error486", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type DescribeAuthorizerRequest = {
    /** The name of the authorizer to describe. */
    authorizerName: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const describeAuthorizerRequestSchema: Schema<DescribeAuthorizerRequest> = s.lazySchema(() =>
    s.object<DescribeAuthorizerRequest>({
      authorizerName: s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[\\w=,@-]+")),
      xAmzContentSha256: s.optional(s.string()),
      xAmzDate: s.optional(s.string()),
      xAmzAlgorithm: s.optional(s.string()),
      xAmzCredential: s.optional(s.string()),
      xAmzSecurityToken: s.optional(s.string()),
      xAmzSignature: s.optional(s.string()),
      xAmzSignedHeaders: s.optional(s.string()),
    }),
  );

  export class DescribeAuthorizerError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Declared<"error484", unknown>
      | Declared<"error485", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeAuthorizerError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
      { on: 484, kind: "error484", decode: { kind: "json", schema: s.unknown() } },
      { on: 485, kind: "error485", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type TestInvokeAuthorizerRequest = {
    /** The custom authorizer name. */
    authorizerName: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
    body: AuthorizerTestRequest;
  };

  export const testInvokeAuthorizerRequestSchema: Schema<TestInvokeAuthorizerRequest> = s.lazySchema(() =>
    s.object<TestInvokeAuthorizerRequest>({
      authorizerName: s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[\\w=,@-]+")),
      xAmzContentSha256: s.optional(s.string()),
      xAmzDate: s.optional(s.string()),
      xAmzAlgorithm: s.optional(s.string()),
      xAmzCredential: s.optional(s.string()),
      xAmzSecurityToken: s.optional(s.string()),
      xAmzSignature: s.optional(s.string()),
      xAmzSignedHeaders: s.optional(s.string()),
      body: authorizerTestRequestSchema,
    }),
  );

  export class TestInvokeAuthorizerError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Declared<"error484", unknown>
      | Declared<"error485", unknown>
      | Declared<"error486", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<TestInvokeAuthorizerError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
      { on: 484, kind: "error484", decode: { kind: "json", schema: s.unknown() } },
      { on: 485, kind: "error485", decode: { kind: "json", schema: s.unknown() } },
      { on: 486, kind: "error486", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type UpdateAuthorizerRequest = {
    /** The authorizer name. */
    authorizerName: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
    body: AuthorizerRequestUpdateAuthorizer;
  };

  export const updateAuthorizerRequestSchema: Schema<UpdateAuthorizerRequest> = s.lazySchema(() =>
    s.object<UpdateAuthorizerRequest>({
      authorizerName: s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[\\w=,@-]+")),
      xAmzContentSha256: s.optional(s.string()),
      xAmzDate: s.optional(s.string()),
      xAmzAlgorithm: s.optional(s.string()),
      xAmzCredential: s.optional(s.string()),
      xAmzSecurityToken: s.optional(s.string()),
      xAmzSignature: s.optional(s.string()),
      xAmzSignedHeaders: s.optional(s.string()),
      body: authorizerRequestUpdateAuthorizerSchema,
    }),
  );

  export class UpdateAuthorizerError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Declared<"error484", unknown>
      | Declared<"error485", unknown>
      | Declared<"error486", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateAuthorizerError> = [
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
