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
  createRoleAliasResponseInternalSchema,
  type CreateRoleAliasResponse,
} from "../models/create-role-alias-response.js";
import {
  describeRoleAliasResponseInternalSchema,
  type DescribeRoleAliasResponse,
} from "../models/describe-role-alias-response.js";
import {
  listRoleAliasesResponseInternalSchema,
  type ListRoleAliasesResponse,
} from "../models/list-role-aliases-response.js";
import {
  roleAliasesRequestUpdateRoleAliasInternalSchema,
  roleAliasesRequestUpdateRoleAliasSchema,
  type RoleAliasesRequestUpdateRoleAlias,
} from "../models/role-aliases-request-update-role-alias.js";
import {
  roleAliasesRequestInternalSchema,
  roleAliasesRequestSchema,
  type RoleAliasesRequest,
} from "../models/role-aliases-request.js";
import {
  updateRoleAliasResponseInternalSchema,
  type UpdateRoleAliasResponse,
} from "../models/update-role-alias-response.js";
import type { Servers } from "../servers.js";

export class RoleAliases {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Amazon IoT Device Defender Create Role Alias
   *
   * @remarks
   * Creates a role alias.
   *
   * Requires permission to access the CreateRoleAlias action.
   *
   * @returns Success
   *
   * @throws {@link RoleAliases.CreateRoleAliasError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createRoleAlias(
    request: RoleAliases.CreateRoleAliasRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateRoleAliasResponse, RoleAliases.CreateRoleAliasError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/role-aliases/{roleAlias}"),
        auth: this.#auth.hmac,
        pathParams: [{ name: "roleAlias", value: request.roleAlias, schema: s.string() }],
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
        body: { kind: "json", value: request.body, schema: roleAliasesRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: createRoleAliasResponseInternalSchema },
        errorFactory: RoleAliases.CreateRoleAliasError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Delete Role Alias
   *
   * @remarks
   * Deletes a role alias
   *
   * Requires permission to access the DeleteRoleAlias action.
   *
   * @returns Success
   *
   * @throws {@link RoleAliases.DeleteRoleAliasError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteRoleAlias(
    request: RoleAliases.DeleteRoleAliasRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, RoleAliases.DeleteRoleAliasError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/role-aliases/{roleAlias}"),
        auth: this.#auth.hmac,
        pathParams: [{ name: "roleAlias", value: request.roleAlias, schema: s.string() }],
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
        errorFactory: RoleAliases.DeleteRoleAliasError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Describe Role Alias
   *
   * @remarks
   * Describes a role alias.
   *
   * Requires permission to access the DescribeRoleAlias action.
   *
   * @returns Success
   *
   * @throws {@link RoleAliases.DescribeRoleAliasError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeRoleAlias(
    request: RoleAliases.DescribeRoleAliasRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeRoleAliasResponse, RoleAliases.DescribeRoleAliasError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/role-aliases/{roleAlias}"),
        auth: this.#auth.hmac,
        pathParams: [{ name: "roleAlias", value: request.roleAlias, schema: s.string() }],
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
        success: { kind: "json", schema: describeRoleAliasResponseInternalSchema },
        errorFactory: RoleAliases.DescribeRoleAliasError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender List Role Aliases
   *
   * @remarks
   * Lists the role aliases registered in your account.
   *
   * Requires permission to access the ListRoleAliases action.
   *
   * @returns Success
   *
   * @throws {@link RoleAliases.ListRoleAliasesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listRoleAliases(
    request: RoleAliases.ListRoleAliasesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListRoleAliasesResponse, RoleAliases.ListRoleAliasesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/role-aliases"),
        auth: this.#auth.hmac,
        pathParams: [],
        query: [
          { name: "pageSize", value: request.pageSize, schema: s.optional(s.int()) },
          { name: "marker", value: request.marker, schema: s.optional(s.string()) },
          { name: "isAscendingOrder", value: request.isAscendingOrder, schema: s.optional(s.boolean()) },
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
        success: { kind: "json", schema: listRoleAliasesResponseInternalSchema },
        errorFactory: RoleAliases.ListRoleAliasesError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Update Role Alias
   *
   * @remarks
   * Updates a role alias.
   *
   * Requires permission to access the UpdateRoleAlias action.
   *
   * @returns Success
   *
   * @throws {@link RoleAliases.UpdateRoleAliasError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateRoleAlias(
    request: RoleAliases.UpdateRoleAliasRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateRoleAliasResponse, RoleAliases.UpdateRoleAliasError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/role-aliases/{roleAlias}"),
        auth: this.#auth.hmac,
        pathParams: [{ name: "roleAlias", value: request.roleAlias, schema: s.string() }],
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
        body: { kind: "json", value: request.body, schema: roleAliasesRequestUpdateRoleAliasInternalSchema },
      },
      {
        success: { kind: "json", schema: updateRoleAliasResponseInternalSchema },
        errorFactory: RoleAliases.UpdateRoleAliasError,
      },
      options,
    );
  }
}

export namespace RoleAliases {
  export type CreateRoleAliasRequest = {
    /**
     * The role alias that points to a role ARN. This allows you to change the role without having
     * to update the device.
     */
    roleAlias: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
    body: RoleAliasesRequest;
  };

  export const createRoleAliasRequestSchema: Schema<CreateRoleAliasRequest> = s.lazySchema(() =>
    s.object<CreateRoleAliasRequest>({
      roleAlias: s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[\\w=,@-]+")),
      xAmzContentSha256: s.optional(s.string()),
      xAmzDate: s.optional(s.string()),
      xAmzAlgorithm: s.optional(s.string()),
      xAmzCredential: s.optional(s.string()),
      xAmzSecurityToken: s.optional(s.string()),
      xAmzSignature: s.optional(s.string()),
      xAmzSignedHeaders: s.optional(s.string()),
      body: roleAliasesRequestSchema,
    }),
  );

  export class CreateRoleAliasError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Declared<"error484", unknown>
      | Declared<"error485", unknown>
      | Declared<"error486", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateRoleAliasError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
      { on: 484, kind: "error484", decode: { kind: "json", schema: s.unknown() } },
      { on: 485, kind: "error485", decode: { kind: "json", schema: s.unknown() } },
      { on: 486, kind: "error486", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type DeleteRoleAliasRequest = {
    /** The role alias to delete. */
    roleAlias: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const deleteRoleAliasRequestSchema: Schema<DeleteRoleAliasRequest> = s.lazySchema(() =>
    s.object<DeleteRoleAliasRequest>({
      roleAlias: s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[\\w=,@-]+")),
      xAmzContentSha256: s.optional(s.string()),
      xAmzDate: s.optional(s.string()),
      xAmzAlgorithm: s.optional(s.string()),
      xAmzCredential: s.optional(s.string()),
      xAmzSecurityToken: s.optional(s.string()),
      xAmzSignature: s.optional(s.string()),
      xAmzSignedHeaders: s.optional(s.string()),
    }),
  );

  export class DeleteRoleAliasError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Declared<"error484", unknown>
      | Declared<"error485", unknown>
      | Declared<"error486", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteRoleAliasError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
      { on: 484, kind: "error484", decode: { kind: "json", schema: s.unknown() } },
      { on: 485, kind: "error485", decode: { kind: "json", schema: s.unknown() } },
      { on: 486, kind: "error486", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type DescribeRoleAliasRequest = {
    /** The role alias to describe. */
    roleAlias: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const describeRoleAliasRequestSchema: Schema<DescribeRoleAliasRequest> = s.lazySchema(() =>
    s.object<DescribeRoleAliasRequest>({
      roleAlias: s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[\\w=,@-]+")),
      xAmzContentSha256: s.optional(s.string()),
      xAmzDate: s.optional(s.string()),
      xAmzAlgorithm: s.optional(s.string()),
      xAmzCredential: s.optional(s.string()),
      xAmzSecurityToken: s.optional(s.string()),
      xAmzSignature: s.optional(s.string()),
      xAmzSignedHeaders: s.optional(s.string()),
    }),
  );

  export class DescribeRoleAliasError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Declared<"error484", unknown>
      | Declared<"error485", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeRoleAliasError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
      { on: 484, kind: "error484", decode: { kind: "json", schema: s.unknown() } },
      { on: 485, kind: "error485", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type ListRoleAliasesRequest = {
    /** The maximum number of results to return at one time. */
    pageSize?: number;
    /** A marker used to get the next set of results. */
    marker?: string;
    /** Return the list of role aliases in ascending alphabetical order. */
    isAscendingOrder?: boolean;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const listRoleAliasesRequestSchema: Schema<ListRoleAliasesRequest> = s.lazySchema(() =>
    s.object<ListRoleAliasesRequest>({
      pageSize: s.optional(s.int().check(s.gte(1), s.lte(250))),
      marker: s.optional(s.string().check(s.maxLength(1024), s.pattern("[A-Za-z0-9+/]+={0,2}"))),
      isAscendingOrder: s.optional(s.boolean()),
      xAmzContentSha256: s.optional(s.string()),
      xAmzDate: s.optional(s.string()),
      xAmzAlgorithm: s.optional(s.string()),
      xAmzCredential: s.optional(s.string()),
      xAmzSecurityToken: s.optional(s.string()),
      xAmzSignature: s.optional(s.string()),
      xAmzSignedHeaders: s.optional(s.string()),
    }),
  );

  export class ListRoleAliasesError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Declared<"error484", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListRoleAliasesError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
      { on: 484, kind: "error484", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type UpdateRoleAliasRequest = {
    /** The role alias to update. */
    roleAlias: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
    body: RoleAliasesRequestUpdateRoleAlias;
  };

  export const updateRoleAliasRequestSchema: Schema<UpdateRoleAliasRequest> = s.lazySchema(() =>
    s.object<UpdateRoleAliasRequest>({
      roleAlias: s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[\\w=,@-]+")),
      xAmzContentSha256: s.optional(s.string()),
      xAmzDate: s.optional(s.string()),
      xAmzAlgorithm: s.optional(s.string()),
      xAmzCredential: s.optional(s.string()),
      xAmzSecurityToken: s.optional(s.string()),
      xAmzSignature: s.optional(s.string()),
      xAmzSignedHeaders: s.optional(s.string()),
      body: roleAliasesRequestUpdateRoleAliasSchema,
    }),
  );

  export class UpdateRoleAliasError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Declared<"error484", unknown>
      | Declared<"error485", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateRoleAliasError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
      { on: 484, kind: "error484", decode: { kind: "json", schema: s.unknown() } },
      { on: 485, kind: "error485", decode: { kind: "json", schema: s.unknown() } },
    ];
  }
}
