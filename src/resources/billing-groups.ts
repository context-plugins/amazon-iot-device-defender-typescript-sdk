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
  billingGroupsAddThingToBillingGroupRequestInternalSchema,
  type BillingGroupsAddThingToBillingGroupRequest,
} from "../models/billing-groups-add-thing-to-billing-group-request.js";
import {
  billingGroupsRemoveThingFromBillingGroupRequestInternalSchema,
  type BillingGroupsRemoveThingFromBillingGroupRequest,
} from "../models/billing-groups-remove-thing-from-billing-group-request.js";
import {
  billingGroupsRequestUpdateBillingGroupInternalSchema,
  billingGroupsRequestUpdateBillingGroupSchema,
  type BillingGroupsRequestUpdateBillingGroup,
} from "../models/billing-groups-request-update-billing-group.js";
import {
  billingGroupsRequestInternalSchema,
  billingGroupsRequestSchema,
  type BillingGroupsRequest,
} from "../models/billing-groups-request.js";
import {
  createBillingGroupResponseInternalSchema,
  type CreateBillingGroupResponse,
} from "../models/create-billing-group-response.js";
import {
  describeBillingGroupResponseInternalSchema,
  type DescribeBillingGroupResponse,
} from "../models/describe-billing-group-response.js";
import {
  listBillingGroupsResponseInternalSchema,
  type ListBillingGroupsResponse,
} from "../models/list-billing-groups-response.js";
import {
  listThingsInBillingGroupResponseInternalSchema,
  type ListThingsInBillingGroupResponse,
} from "../models/list-things-in-billing-group-response.js";
import {
  updateBillingGroupResponseSchema,
  type UpdateBillingGroupResponse,
} from "../models/update-billing-group-response.js";
import type { Servers } from "../servers.js";

export class BillingGroups {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Amazon IoT Device Defender Add Thing to Billing Group
   *
   * @remarks
   * Adds a thing to a billing group.
   *
   * Requires permission to access the AddThingToBillingGroup action.
   *
   * @returns Success
   *
   * @throws {@link BillingGroups.AddThingToBillingGroupError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  addThingToBillingGroup(
    request: BillingGroups.AddThingToBillingGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, BillingGroups.AddThingToBillingGroupError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/billing-groups/addThingToBillingGroup"),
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
          schema: billingGroupsAddThingToBillingGroupRequestInternalSchema,
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: BillingGroups.AddThingToBillingGroupError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Create Billing Group
   *
   * @remarks
   * Creates a billing group.
   *
   * Requires permission to access the CreateBillingGroup action.
   *
   * @returns Success
   *
   * @throws {@link BillingGroups.CreateBillingGroupError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createBillingGroup(
    request: BillingGroups.CreateBillingGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateBillingGroupResponse, BillingGroups.CreateBillingGroupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/billing-groups/{billingGroupName}"),
        auth: this.#auth.hmac,
        pathParams: [{ name: "billingGroupName", value: request.billingGroupName, schema: s.string() }],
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
        body: { kind: "json", value: request.body, schema: billingGroupsRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: createBillingGroupResponseInternalSchema },
        errorFactory: BillingGroups.CreateBillingGroupError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Delete Billing Group
   *
   * @remarks
   * Deletes the billing group.
   *
   * Requires permission to access the DeleteBillingGroup action.
   *
   * @returns Success
   *
   * @throws {@link BillingGroups.DeleteBillingGroupError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteBillingGroup(
    request: BillingGroups.DeleteBillingGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, BillingGroups.DeleteBillingGroupError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/billing-groups/{billingGroupName}"),
        auth: this.#auth.hmac,
        pathParams: [{ name: "billingGroupName", value: request.billingGroupName, schema: s.string() }],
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
        errorFactory: BillingGroups.DeleteBillingGroupError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Describe Billing Group
   *
   * @remarks
   * Returns information about a billing group.
   *
   * Requires permission to access the DescribeBillingGroup action.
   *
   * @returns Success
   *
   * @throws {@link BillingGroups.DescribeBillingGroupError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeBillingGroup(
    request: BillingGroups.DescribeBillingGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeBillingGroupResponse, BillingGroups.DescribeBillingGroupError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/billing-groups/{billingGroupName}"),
        auth: this.#auth.hmac,
        pathParams: [{ name: "billingGroupName", value: request.billingGroupName, schema: s.string() }],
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
        success: { kind: "json", schema: describeBillingGroupResponseInternalSchema },
        errorFactory: BillingGroups.DescribeBillingGroupError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender List Billing Groups
   *
   * @remarks
   * Lists the billing groups you have created.
   *
   * Requires permission to access the ListBillingGroups action.
   *
   * @returns Success
   *
   * @throws {@link BillingGroups.ListBillingGroupsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listBillingGroups(
    request: BillingGroups.ListBillingGroupsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListBillingGroupsResponse, BillingGroups.ListBillingGroupsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/billing-groups"),
        auth: this.#auth.hmac,
        pathParams: [],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "namePrefixFilter", value: request.namePrefixFilter, schema: s.optional(s.string()) },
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
        success: { kind: "json", schema: listBillingGroupsResponseInternalSchema },
        errorFactory: BillingGroups.ListBillingGroupsError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender List Things in Billing Group
   *
   * @remarks
   * Lists the things you have added to the given billing group.
   *
   * Requires permission to access the ListThingsInBillingGroup action.
   *
   * @returns Success
   *
   * @throws {@link BillingGroups.ListThingsInBillingGroupError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listThingsInBillingGroup(
    request: BillingGroups.ListThingsInBillingGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<ListThingsInBillingGroupResponse, BillingGroups.ListThingsInBillingGroupError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/billing-groups/{billingGroupName}/things"),
        auth: this.#auth.hmac,
        pathParams: [{ name: "billingGroupName", value: request.billingGroupName, schema: s.string() }],
        query: [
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
        success: { kind: "json", schema: listThingsInBillingGroupResponseInternalSchema },
        errorFactory: BillingGroups.ListThingsInBillingGroupError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Remove Thing from Billing Group
   *
   * @remarks
   * Removes the given thing from the billing group.
   *
   * Requires permission to access the RemoveThingFromBillingGroup action.
   *
   * This call is asynchronous. It might take several seconds for the detachment to propagate.
   *
   * @returns Success
   *
   * @throws {@link BillingGroups.RemoveThingFromBillingGroupError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  removeThingFromBillingGroup(
    request: BillingGroups.RemoveThingFromBillingGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, BillingGroups.RemoveThingFromBillingGroupError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/billing-groups/removeThingFromBillingGroup"),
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
          schema: billingGroupsRemoveThingFromBillingGroupRequestInternalSchema,
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: BillingGroups.RemoveThingFromBillingGroupError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Update Billing Group
   *
   * @remarks
   * Updates information about the billing group.
   *
   * Requires permission to access the UpdateBillingGroup action.
   *
   * @returns Success
   *
   * @throws {@link BillingGroups.UpdateBillingGroupError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateBillingGroup(
    request: BillingGroups.UpdateBillingGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateBillingGroupResponse, BillingGroups.UpdateBillingGroupError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/billing-groups/{billingGroupName}"),
        auth: this.#auth.hmac,
        pathParams: [{ name: "billingGroupName", value: request.billingGroupName, schema: s.string() }],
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
          schema: billingGroupsRequestUpdateBillingGroupInternalSchema,
        },
      },
      {
        success: { kind: "json", schema: updateBillingGroupResponseSchema },
        errorFactory: BillingGroups.UpdateBillingGroupError,
      },
      options,
    );
  }
}

export namespace BillingGroups {
  export type AddThingToBillingGroupRequest = {
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
    body: BillingGroupsAddThingToBillingGroupRequest;
  };

  export class AddThingToBillingGroupError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<AddThingToBillingGroupError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type CreateBillingGroupRequest = {
    /** The name you wish to give to the billing group. */
    billingGroupName: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
    body: BillingGroupsRequest;
  };

  export const createBillingGroupRequestSchema: Schema<CreateBillingGroupRequest> = s.lazySchema(() =>
    s.object<CreateBillingGroupRequest>({
      billingGroupName: s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+")),
      xAmzContentSha256: s.optional(s.string()),
      xAmzDate: s.optional(s.string()),
      xAmzAlgorithm: s.optional(s.string()),
      xAmzCredential: s.optional(s.string()),
      xAmzSecurityToken: s.optional(s.string()),
      xAmzSignature: s.optional(s.string()),
      xAmzSignedHeaders: s.optional(s.string()),
      body: billingGroupsRequestSchema,
    }),
  );

  export class CreateBillingGroupError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateBillingGroupError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type DeleteBillingGroupRequest = {
    /** The name of the billing group. */
    billingGroupName: string;
    /**
     * The expected version of the billing group. If the version of the billing group does not match
     * the expected version specified in the request, the <code>DeleteBillingGroup</code> request is
     * rejected with a <code>VersionConflictException</code>.
     */
    expectedVersion?: number;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const deleteBillingGroupRequestSchema: Schema<DeleteBillingGroupRequest> = s.lazySchema(() =>
    s.object<DeleteBillingGroupRequest>({
      billingGroupName: s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+")),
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

  export class DeleteBillingGroupError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteBillingGroupError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type DescribeBillingGroupRequest = {
    /** The name of the billing group. */
    billingGroupName: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const describeBillingGroupRequestSchema: Schema<DescribeBillingGroupRequest> = s.lazySchema(() =>
    s.object<DescribeBillingGroupRequest>({
      billingGroupName: s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+")),
      xAmzContentSha256: s.optional(s.string()),
      xAmzDate: s.optional(s.string()),
      xAmzAlgorithm: s.optional(s.string()),
      xAmzCredential: s.optional(s.string()),
      xAmzSecurityToken: s.optional(s.string()),
      xAmzSignature: s.optional(s.string()),
      xAmzSignedHeaders: s.optional(s.string()),
    }),
  );

  export class DescribeBillingGroupError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeBillingGroupError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type ListBillingGroupsRequest = {
    /**
     * To retrieve the next set of results, the <code>nextToken</code> value from a previous
     * response; otherwise <b>null</b> to receive the first set of results.
     */
    nextToken?: string;
    /** The maximum number of results to return per request. */
    maxResults?: number;
    /** Limit the results to billing groups whose names have the given prefix. */
    namePrefixFilter?: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const listBillingGroupsRequestSchema: Schema<ListBillingGroupsRequest> = s.lazySchema(() =>
    s.object<ListBillingGroupsRequest>({
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int().check(s.gte(1), s.lte(250))),
      namePrefixFilter: s.optional(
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

  export class ListBillingGroupsError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListBillingGroupsError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type ListThingsInBillingGroupRequest = {
    /** The name of the billing group. */
    billingGroupName: string;
    /**
     * To retrieve the next set of results, the <code>nextToken</code> value from a previous
     * response; otherwise <b>null</b> to receive the first set of results.
     */
    nextToken?: string;
    /** The maximum number of results to return per request. */
    maxResults?: number;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const listThingsInBillingGroupRequestSchema: Schema<ListThingsInBillingGroupRequest> = s.lazySchema(
    () =>
      s.object<ListThingsInBillingGroupRequest>({
        billingGroupName: s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+")),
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

  export class ListThingsInBillingGroupError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListThingsInBillingGroupError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type RemoveThingFromBillingGroupRequest = {
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
    body: BillingGroupsRemoveThingFromBillingGroupRequest;
  };

  export class RemoveThingFromBillingGroupError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<RemoveThingFromBillingGroupError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type UpdateBillingGroupRequest = {
    /** The name of the billing group. */
    billingGroupName: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
    body: BillingGroupsRequestUpdateBillingGroup;
  };

  export const updateBillingGroupRequestSchema: Schema<UpdateBillingGroupRequest> = s.lazySchema(() =>
    s.object<UpdateBillingGroupRequest>({
      billingGroupName: s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+")),
      xAmzContentSha256: s.optional(s.string()),
      xAmzDate: s.optional(s.string()),
      xAmzAlgorithm: s.optional(s.string()),
      xAmzCredential: s.optional(s.string()),
      xAmzSecurityToken: s.optional(s.string()),
      xAmzSignature: s.optional(s.string()),
      xAmzSignedHeaders: s.optional(s.string()),
      body: billingGroupsRequestUpdateBillingGroupSchema,
    }),
  );

  export class UpdateBillingGroupError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Declared<"error484", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateBillingGroupError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
      { on: 484, kind: "error484", decode: { kind: "json", schema: s.unknown() } },
    ];
  }
}
