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
  createDynamicThingGroupResponseInternalSchema,
  type CreateDynamicThingGroupResponse,
} from "../models/create-dynamic-thing-group-response.js";
import {
  dynamicThingGroupsRequestUpdateDynamicThingGroupInternalSchema,
  dynamicThingGroupsRequestUpdateDynamicThingGroupSchema,
  type DynamicThingGroupsRequestUpdateDynamicThingGroup,
} from "../models/dynamic-thing-groups-request-update-dynamic-thing-group.js";
import {
  dynamicThingGroupsRequestInternalSchema,
  dynamicThingGroupsRequestSchema,
  type DynamicThingGroupsRequest,
} from "../models/dynamic-thing-groups-request.js";
import {
  updateDynamicThingGroupResponseSchema,
  type UpdateDynamicThingGroupResponse,
} from "../models/update-dynamic-thing-group-response.js";
import type { Servers } from "../servers.js";

export class DynamicThingGroups {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Amazon IoT Device Defender Create Dynamic Thing Group
   *
   * @remarks
   * Creates a dynamic thing group.
   *
   * Requires permission to access the CreateDynamicThingGroup action.
   *
   * @returns Success
   *
   * @throws {@link DynamicThingGroups.CreateDynamicThingGroupError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createDynamicThingGroup(
    request: DynamicThingGroups.CreateDynamicThingGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateDynamicThingGroupResponse, DynamicThingGroups.CreateDynamicThingGroupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/dynamic-thing-groups/{thingGroupName}"),
        auth: this.#auth.hmac,
        pathParams: [{ name: "thingGroupName", value: request.thingGroupName, schema: s.string() }],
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
        body: { kind: "json", value: request.body, schema: dynamicThingGroupsRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: createDynamicThingGroupResponseInternalSchema },
        errorFactory: DynamicThingGroups.CreateDynamicThingGroupError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Delete Dynamic Thing Group
   *
   * @remarks
   * Deletes a dynamic thing group.
   *
   * Requires permission to access the DeleteDynamicThingGroup action.
   *
   * @returns Success
   *
   * @throws {@link DynamicThingGroups.DeleteDynamicThingGroupError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteDynamicThingGroup(
    request: DynamicThingGroups.DeleteDynamicThingGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, DynamicThingGroups.DeleteDynamicThingGroupError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/dynamic-thing-groups/{thingGroupName}"),
        auth: this.#auth.hmac,
        pathParams: [{ name: "thingGroupName", value: request.thingGroupName, schema: s.string() }],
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
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: DynamicThingGroups.DeleteDynamicThingGroupError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Update Dynamic Thing Group
   *
   * @remarks
   * Updates a dynamic thing group.
   *
   * Requires permission to access the UpdateDynamicThingGroup action.
   *
   * @returns Success
   *
   * @throws {@link DynamicThingGroups.UpdateDynamicThingGroupError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateDynamicThingGroup(
    request: DynamicThingGroups.UpdateDynamicThingGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateDynamicThingGroupResponse, DynamicThingGroups.UpdateDynamicThingGroupError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/dynamic-thing-groups/{thingGroupName}"),
        auth: this.#auth.hmac,
        pathParams: [{ name: "thingGroupName", value: request.thingGroupName, schema: s.string() }],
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
          schema: dynamicThingGroupsRequestUpdateDynamicThingGroupInternalSchema,
        },
      },
      {
        success: { kind: "json", schema: updateDynamicThingGroupResponseSchema },
        errorFactory: DynamicThingGroups.UpdateDynamicThingGroupError,
      },
      options,
    );
  }
}

export namespace DynamicThingGroups {
  export type CreateDynamicThingGroupRequest = {
    /** The dynamic thing group name to create. */
    thingGroupName: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
    body: DynamicThingGroupsRequest;
  };

  export const createDynamicThingGroupRequestSchema: Schema<CreateDynamicThingGroupRequest> = s.lazySchema(
    () =>
      s.object<CreateDynamicThingGroupRequest>({
        thingGroupName: s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+")),
        xAmzContentSha256: s.optional(s.string()),
        xAmzDate: s.optional(s.string()),
        xAmzAlgorithm: s.optional(s.string()),
        xAmzCredential: s.optional(s.string()),
        xAmzSecurityToken: s.optional(s.string()),
        xAmzSignature: s.optional(s.string()),
        xAmzSignedHeaders: s.optional(s.string()),
        body: dynamicThingGroupsRequestSchema,
      }),
  );

  export class CreateDynamicThingGroupError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Declared<"error484", unknown>
      | Declared<"error485", unknown>
      | Declared<"error486", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateDynamicThingGroupError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
      { on: 484, kind: "error484", decode: { kind: "json", schema: s.unknown() } },
      { on: 485, kind: "error485", decode: { kind: "json", schema: s.unknown() } },
      { on: 486, kind: "error486", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type DeleteDynamicThingGroupRequest = {
    /** The name of the dynamic thing group to delete. */
    thingGroupName: string;
    /** The expected version of the dynamic thing group to delete. */
    expectedVersion?: number;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const deleteDynamicThingGroupRequestSchema: Schema<DeleteDynamicThingGroupRequest> = s.lazySchema(
    () =>
      s.object<DeleteDynamicThingGroupRequest>({
        thingGroupName: s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+")),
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

  export class DeleteDynamicThingGroupError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteDynamicThingGroupError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type UpdateDynamicThingGroupRequest = {
    /** The name of the dynamic thing group to update. */
    thingGroupName: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
    body: DynamicThingGroupsRequestUpdateDynamicThingGroup;
  };

  export const updateDynamicThingGroupRequestSchema: Schema<UpdateDynamicThingGroupRequest> = s.lazySchema(
    () =>
      s.object<UpdateDynamicThingGroupRequest>({
        thingGroupName: s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+")),
        xAmzContentSha256: s.optional(s.string()),
        xAmzDate: s.optional(s.string()),
        xAmzAlgorithm: s.optional(s.string()),
        xAmzCredential: s.optional(s.string()),
        xAmzSecurityToken: s.optional(s.string()),
        xAmzSignature: s.optional(s.string()),
        xAmzSignedHeaders: s.optional(s.string()),
        body: dynamicThingGroupsRequestUpdateDynamicThingGroupSchema,
      }),
  );

  export class UpdateDynamicThingGroupError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Declared<"error484", unknown>
      | Declared<"error485", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateDynamicThingGroupError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
      { on: 484, kind: "error484", decode: { kind: "json", schema: s.unknown() } },
      { on: 485, kind: "error485", decode: { kind: "json", schema: s.unknown() } },
    ];
  }
}
