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
  createThingGroupResponseInternalSchema,
  type CreateThingGroupResponse,
} from "../models/create-thing-group-response.js";
import {
  describeThingGroupResponseInternalSchema,
  type DescribeThingGroupResponse,
} from "../models/describe-thing-group-response.js";
import {
  listThingGroupsResponseInternalSchema,
  type ListThingGroupsResponse,
} from "../models/list-thing-groups-response.js";
import {
  listThingsInThingGroupResponseInternalSchema,
  type ListThingsInThingGroupResponse,
} from "../models/list-things-in-thing-group-response.js";
import {
  thingGroupsAddThingToThingGroupRequestInternalSchema,
  type ThingGroupsAddThingToThingGroupRequest,
} from "../models/thing-groups-add-thing-to-thing-group-request.js";
import {
  thingGroupsRemoveThingFromThingGroupRequestInternalSchema,
  type ThingGroupsRemoveThingFromThingGroupRequest,
} from "../models/thing-groups-remove-thing-from-thing-group-request.js";
import {
  thingGroupsRequestUpdateThingGroupInternalSchema,
  thingGroupsRequestUpdateThingGroupSchema,
  type ThingGroupsRequestUpdateThingGroup,
} from "../models/thing-groups-request-update-thing-group.js";
import {
  thingGroupsRequestInternalSchema,
  thingGroupsRequestSchema,
  type ThingGroupsRequest,
} from "../models/thing-groups-request.js";
import {
  thingGroupsUpdateThingGroupsForThingRequestInternalSchema,
  type ThingGroupsUpdateThingGroupsForThingRequest,
} from "../models/thing-groups-update-thing-groups-for-thing-request.js";
import {
  updateThingGroupResponseSchema,
  type UpdateThingGroupResponse,
} from "../models/update-thing-group-response.js";
import type { Servers } from "../servers.js";

export class ThingGroups {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Amazon IoT Device Defender Add Thing to Thing Group
   *
   * @remarks
   * Adds a thing to a thing group.
   *
   * Requires permission to access the AddThingToThingGroup action.
   *
   * @returns Success
   *
   * @throws {@link ThingGroups.AddThingToThingGroupError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  addThingToThingGroup(
    request: ThingGroups.AddThingToThingGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ThingGroups.AddThingToThingGroupError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/thing-groups/addThingToThingGroup"),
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
          schema: thingGroupsAddThingToThingGroupRequestInternalSchema,
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: ThingGroups.AddThingToThingGroupError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Create Thing Group
   *
   * @remarks
   * Create a thing group.
   *
   * This is a control plane operation. See Authorization for information about authorizing control
   * plane actions.
   *
   * Requires permission to access the CreateThingGroup action.
   *
   * @returns Success
   *
   * @throws {@link ThingGroups.CreateThingGroupError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createThingGroup(
    request: ThingGroups.CreateThingGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateThingGroupResponse, ThingGroups.CreateThingGroupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/thing-groups/{thingGroupName}"),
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
        body: { kind: "json", value: request.body, schema: thingGroupsRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: createThingGroupResponseInternalSchema },
        errorFactory: ThingGroups.CreateThingGroupError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Delete Thing Group
   *
   * @remarks
   * Deletes a thing group.
   *
   * Requires permission to access the DeleteThingGroup action.
   *
   * @returns Success
   *
   * @throws {@link ThingGroups.DeleteThingGroupError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteThingGroup(
    request: ThingGroups.DeleteThingGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ThingGroups.DeleteThingGroupError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/thing-groups/{thingGroupName}"),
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
        errorFactory: ThingGroups.DeleteThingGroupError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Describe Thing Group
   *
   * @remarks
   * Describe a thing group.
   *
   * Requires permission to access the DescribeThingGroup action.
   *
   * @returns Success
   *
   * @throws {@link ThingGroups.DescribeThingGroupError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeThingGroup(
    request: ThingGroups.DescribeThingGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeThingGroupResponse, ThingGroups.DescribeThingGroupError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/thing-groups/{thingGroupName}"),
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
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeThingGroupResponseInternalSchema },
        errorFactory: ThingGroups.DescribeThingGroupError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender List Thing Groups
   *
   * @remarks
   * List the thing groups in your account.
   *
   * Requires permission to access the ListThingGroups action.
   *
   * @returns Success
   *
   * @throws {@link ThingGroups.ListThingGroupsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listThingGroups(
    request: ThingGroups.ListThingGroupsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListThingGroupsResponse, ThingGroups.ListThingGroupsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/thing-groups"),
        auth: this.#auth.hmac,
        pathParams: [],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "parentGroup", value: request.parentGroup, schema: s.optional(s.string()) },
          { name: "namePrefixFilter", value: request.namePrefixFilter, schema: s.optional(s.string()) },
          { name: "recursive", value: request.recursive, schema: s.optional(s.boolean()) },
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
        success: { kind: "json", schema: listThingGroupsResponseInternalSchema },
        errorFactory: ThingGroups.ListThingGroupsError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender List Things in Thing Group
   *
   * @remarks
   * Lists the things in the specified group.
   *
   * Requires permission to access the ListThingsInThingGroup action.
   *
   * @returns Success
   *
   * @throws {@link ThingGroups.ListThingsInThingGroupError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listThingsInThingGroup(
    request: ThingGroups.ListThingsInThingGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<ListThingsInThingGroupResponse, ThingGroups.ListThingsInThingGroupError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/thing-groups/{thingGroupName}/things"),
        auth: this.#auth.hmac,
        pathParams: [{ name: "thingGroupName", value: request.thingGroupName, schema: s.string() }],
        query: [
          { name: "recursive", value: request.recursive, schema: s.optional(s.boolean()) },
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
        success: { kind: "json", schema: listThingsInThingGroupResponseInternalSchema },
        errorFactory: ThingGroups.ListThingsInThingGroupError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Remove Thing from Thing Group
   *
   * @remarks
   * Remove the specified thing from the specified group.
   *
   * You must specify either a thingGroupArn or a thingGroupName to identify the thing group and
   * either a thingArn or a thingName to identify the thing to remove from the thing group.
   *
   * Requires permission to access the RemoveThingFromThingGroup action.
   *
   * @returns Success
   *
   * @throws {@link ThingGroups.RemoveThingFromThingGroupError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  removeThingFromThingGroup(
    request: ThingGroups.RemoveThingFromThingGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ThingGroups.RemoveThingFromThingGroupError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/thing-groups/removeThingFromThingGroup"),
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
          schema: thingGroupsRemoveThingFromThingGroupRequestInternalSchema,
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: ThingGroups.RemoveThingFromThingGroupError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Update Thing Group
   *
   * @remarks
   * Update a thing group.
   *
   * Requires permission to access the UpdateThingGroup action.
   *
   * @returns Success
   *
   * @throws {@link ThingGroups.UpdateThingGroupError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateThingGroup(
    request: ThingGroups.UpdateThingGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateThingGroupResponse, ThingGroups.UpdateThingGroupError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/thing-groups/{thingGroupName}"),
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
        body: { kind: "json", value: request.body, schema: thingGroupsRequestUpdateThingGroupInternalSchema },
      },
      {
        success: { kind: "json", schema: updateThingGroupResponseSchema },
        errorFactory: ThingGroups.UpdateThingGroupError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Update Thing Groups for Thing
   *
   * @remarks
   * Updates the groups to which the thing belongs.
   *
   * Requires permission to access the UpdateThingGroupsForThing action.
   *
   * @returns Success
   *
   * @throws {@link ThingGroups.UpdateThingGroupsForThingError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateThingGroupsForThing(
    request: ThingGroups.UpdateThingGroupsForThingRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ThingGroups.UpdateThingGroupsForThingError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/thing-groups/updateThingGroupsForThing"),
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
          schema: thingGroupsUpdateThingGroupsForThingRequestInternalSchema,
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: ThingGroups.UpdateThingGroupsForThingError,
      },
      options,
    );
  }
}

export namespace ThingGroups {
  export type AddThingToThingGroupRequest = {
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
    body: ThingGroupsAddThingToThingGroupRequest;
  };

  export class AddThingToThingGroupError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<AddThingToThingGroupError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type CreateThingGroupRequest = {
    /** The thing group name to create. */
    thingGroupName: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
    body: ThingGroupsRequest;
  };

  export const createThingGroupRequestSchema: Schema<CreateThingGroupRequest> = s.lazySchema(() =>
    s.object<CreateThingGroupRequest>({
      thingGroupName: s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+")),
      xAmzContentSha256: s.optional(s.string()),
      xAmzDate: s.optional(s.string()),
      xAmzAlgorithm: s.optional(s.string()),
      xAmzCredential: s.optional(s.string()),
      xAmzSecurityToken: s.optional(s.string()),
      xAmzSignature: s.optional(s.string()),
      xAmzSignedHeaders: s.optional(s.string()),
      body: thingGroupsRequestSchema,
    }),
  );

  export class CreateThingGroupError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateThingGroupError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type DeleteThingGroupRequest = {
    /** The name of the thing group to delete. */
    thingGroupName: string;
    /** The expected version of the thing group to delete. */
    expectedVersion?: number;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const deleteThingGroupRequestSchema: Schema<DeleteThingGroupRequest> = s.lazySchema(() =>
    s.object<DeleteThingGroupRequest>({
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

  export class DeleteThingGroupError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteThingGroupError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type DescribeThingGroupRequest = {
    /** The name of the thing group. */
    thingGroupName: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const describeThingGroupRequestSchema: Schema<DescribeThingGroupRequest> = s.lazySchema(() =>
    s.object<DescribeThingGroupRequest>({
      thingGroupName: s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+")),
      xAmzContentSha256: s.optional(s.string()),
      xAmzDate: s.optional(s.string()),
      xAmzAlgorithm: s.optional(s.string()),
      xAmzCredential: s.optional(s.string()),
      xAmzSecurityToken: s.optional(s.string()),
      xAmzSignature: s.optional(s.string()),
      xAmzSignedHeaders: s.optional(s.string()),
    }),
  );

  export class DescribeThingGroupError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeThingGroupError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type ListThingGroupsRequest = {
    /**
     * To retrieve the next set of results, the <code>nextToken</code> value from a previous
     * response; otherwise <b>null</b> to receive the first set of results.
     */
    nextToken?: string;
    /** The maximum number of results to return at one time. */
    maxResults?: number;
    /** A filter that limits the results to those with the specified parent group. */
    parentGroup?: string;
    /** A filter that limits the results to those with the specified name prefix. */
    namePrefixFilter?: string;
    /** If true, return child groups as well. */
    recursive?: boolean;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const listThingGroupsRequestSchema: Schema<ListThingGroupsRequest> = s.lazySchema(() =>
    s.object<ListThingGroupsRequest>({
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int().check(s.gte(1), s.lte(250))),
      parentGroup: s.optional(
        s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+")),
      ),
      namePrefixFilter: s.optional(
        s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+")),
      ),
      recursive: s.optional(s.boolean()),
      xAmzContentSha256: s.optional(s.string()),
      xAmzDate: s.optional(s.string()),
      xAmzAlgorithm: s.optional(s.string()),
      xAmzCredential: s.optional(s.string()),
      xAmzSecurityToken: s.optional(s.string()),
      xAmzSignature: s.optional(s.string()),
      xAmzSignedHeaders: s.optional(s.string()),
    }),
  );

  export class ListThingGroupsError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListThingGroupsError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type ListThingsInThingGroupRequest = {
    /** The thing group name. */
    thingGroupName: string;
    /** When true, list things in this thing group and in all child groups as well. */
    recursive?: boolean;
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

  export const listThingsInThingGroupRequestSchema: Schema<ListThingsInThingGroupRequest> = s.lazySchema(() =>
    s.object<ListThingsInThingGroupRequest>({
      thingGroupName: s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+")),
      recursive: s.optional(s.boolean()),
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

  export class ListThingsInThingGroupError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListThingsInThingGroupError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type RemoveThingFromThingGroupRequest = {
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
    body: ThingGroupsRemoveThingFromThingGroupRequest;
  };

  export class RemoveThingFromThingGroupError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<RemoveThingFromThingGroupError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type UpdateThingGroupRequest = {
    /** The thing group to update. */
    thingGroupName: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
    body: ThingGroupsRequestUpdateThingGroup;
  };

  export const updateThingGroupRequestSchema: Schema<UpdateThingGroupRequest> = s.lazySchema(() =>
    s.object<UpdateThingGroupRequest>({
      thingGroupName: s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+")),
      xAmzContentSha256: s.optional(s.string()),
      xAmzDate: s.optional(s.string()),
      xAmzAlgorithm: s.optional(s.string()),
      xAmzCredential: s.optional(s.string()),
      xAmzSecurityToken: s.optional(s.string()),
      xAmzSignature: s.optional(s.string()),
      xAmzSignedHeaders: s.optional(s.string()),
      body: thingGroupsRequestUpdateThingGroupSchema,
    }),
  );

  export class UpdateThingGroupError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Declared<"error484", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateThingGroupError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
      { on: 484, kind: "error484", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type UpdateThingGroupsForThingRequest = {
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
    body: ThingGroupsUpdateThingGroupsForThingRequest;
  };

  export class UpdateThingGroupsForThingError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateThingGroupsForThingError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
    ];
  }
}
