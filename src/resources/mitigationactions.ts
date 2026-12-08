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
  createMitigationActionResponseSchema,
  type CreateMitigationActionResponse,
} from "../models/create-mitigation-action-response.js";
import {
  describeMitigationActionResponseInternalSchema,
  type DescribeMitigationActionResponse,
} from "../models/describe-mitigation-action-response.js";
import {
  listMitigationActionsResponseInternalSchema,
  type ListMitigationActionsResponse,
} from "../models/list-mitigation-actions-response.js";
import { mitigationActionTypeSchema, type MitigationActionType } from "../models/mitigation-action-type.js";
import {
  mitigationactionsActionsRequestUpdateMitigationActionInternalSchema,
  mitigationactionsActionsRequestUpdateMitigationActionSchema,
  type MitigationactionsActionsRequestUpdateMitigationAction,
} from "../models/mitigationactions-actions-request-update-mitigation-action.js";
import {
  mitigationactionsActionsRequestInternalSchema,
  mitigationactionsActionsRequestSchema,
  type MitigationactionsActionsRequest,
} from "../models/mitigationactions-actions-request.js";
import {
  updateMitigationActionResponseSchema,
  type UpdateMitigationActionResponse,
} from "../models/update-mitigation-action-response.js";
import type { Servers } from "../servers.js";

export class Mitigationactions {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Amazon IoT Device Defender Create Mitigation Action
   *
   * @remarks
   * Defines an action that can be applied to audit findings by using
   * StartAuditMitigationActionsTask. Only certain types of mitigation actions can be applied to
   * specific check names. For more information, see Mitigation actions. Each mitigation action can
   * apply only one type of change.
   *
   * Requires permission to access the CreateMitigationAction action.
   *
   * @returns Success
   *
   * @throws {@link Mitigationactions.CreateMitigationActionError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createMitigationAction(
    request: Mitigationactions.CreateMitigationActionRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateMitigationActionResponse, Mitigationactions.CreateMitigationActionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/mitigationactions/actions/{actionName}"),
        auth: this.#auth.hmac,
        pathParams: [{ name: "actionName", value: request.actionName, schema: s.string() }],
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
        body: { kind: "json", value: request.body, schema: mitigationactionsActionsRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: createMitigationActionResponseSchema },
        errorFactory: Mitigationactions.CreateMitigationActionError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Delete Mitigation Action
   *
   * @remarks
   * Deletes a defined mitigation action from your Amazon Web Services accounts.
   *
   * Requires permission to access the DeleteMitigationAction action.
   *
   * @returns Success
   *
   * @throws {@link Mitigationactions.DeleteMitigationActionError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteMitigationAction(
    request: Mitigationactions.DeleteMitigationActionRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Mitigationactions.DeleteMitigationActionError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/mitigationactions/actions/{actionName}"),
        auth: this.#auth.hmac,
        pathParams: [{ name: "actionName", value: request.actionName, schema: s.string() }],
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
        errorFactory: Mitigationactions.DeleteMitigationActionError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Describe Mitigation Action
   *
   * @remarks
   * Gets information about a mitigation action.
   *
   * Requires permission to access the DescribeMitigationAction action.
   *
   * @returns Success
   *
   * @throws {@link Mitigationactions.DescribeMitigationActionError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeMitigationAction(
    request: Mitigationactions.DescribeMitigationActionRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeMitigationActionResponse, Mitigationactions.DescribeMitigationActionError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/mitigationactions/actions/{actionName}"),
        auth: this.#auth.hmac,
        pathParams: [{ name: "actionName", value: request.actionName, schema: s.string() }],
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
        success: { kind: "json", schema: describeMitigationActionResponseInternalSchema },
        errorFactory: Mitigationactions.DescribeMitigationActionError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender List Mitigation Actions
   *
   * @remarks
   * Gets a list of all mitigation actions that match the specified filter criteria.
   *
   * Requires permission to access the ListMitigationActions action.
   *
   * @returns Success
   *
   * @throws {@link Mitigationactions.ListMitigationActionsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listMitigationActions(
    request: Mitigationactions.ListMitigationActionsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListMitigationActionsResponse, Mitigationactions.ListMitigationActionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/mitigationactions/actions"),
        auth: this.#auth.hmac,
        pathParams: [],
        query: [
          {
            name: "actionType",
            value: request.actionType,
            schema: s.optional(s.lazy(() => mitigationActionTypeSchema)),
          },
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
        success: { kind: "json", schema: listMitigationActionsResponseInternalSchema },
        errorFactory: Mitigationactions.ListMitigationActionsError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Update Mitigation Action
   *
   * @remarks
   * Updates the definition for the specified mitigation action.
   *
   * Requires permission to access the UpdateMitigationAction action.
   *
   * @returns Success
   *
   * @throws {@link Mitigationactions.UpdateMitigationActionError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateMitigationAction(
    request: Mitigationactions.UpdateMitigationActionRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateMitigationActionResponse, Mitigationactions.UpdateMitigationActionError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/mitigationactions/actions/{actionName}"),
        auth: this.#auth.hmac,
        pathParams: [{ name: "actionName", value: request.actionName, schema: s.string() }],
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
          schema: mitigationactionsActionsRequestUpdateMitigationActionInternalSchema,
        },
      },
      {
        success: { kind: "json", schema: updateMitigationActionResponseSchema },
        errorFactory: Mitigationactions.UpdateMitigationActionError,
      },
      options,
    );
  }
}

export namespace Mitigationactions {
  export type CreateMitigationActionRequest = {
    /**
     * A friendly name for the action. Choose a friendly name that accurately describes the action
     * (for example, <code>EnableLoggingAction</code>).
     */
    actionName: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
    body: MitigationactionsActionsRequest;
  };

  export const createMitigationActionRequestSchema: Schema<CreateMitigationActionRequest> = s.lazySchema(() =>
    s.object<CreateMitigationActionRequest>({
      actionName: s.string().check(s.maxLength(128), s.pattern("[a-zA-Z0-9_-]+")),
      xAmzContentSha256: s.optional(s.string()),
      xAmzDate: s.optional(s.string()),
      xAmzAlgorithm: s.optional(s.string()),
      xAmzCredential: s.optional(s.string()),
      xAmzSecurityToken: s.optional(s.string()),
      xAmzSignature: s.optional(s.string()),
      xAmzSignedHeaders: s.optional(s.string()),
      body: mitigationactionsActionsRequestSchema,
    }),
  );

  export class CreateMitigationActionError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Declared<"error484", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateMitigationActionError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
      { on: 484, kind: "error484", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type DeleteMitigationActionRequest = {
    /** The name of the mitigation action that you want to delete. */
    actionName: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const deleteMitigationActionRequestSchema: Schema<DeleteMitigationActionRequest> = s.lazySchema(() =>
    s.object<DeleteMitigationActionRequest>({
      actionName: s.string().check(s.maxLength(128), s.pattern("[a-zA-Z0-9_-]+")),
      xAmzContentSha256: s.optional(s.string()),
      xAmzDate: s.optional(s.string()),
      xAmzAlgorithm: s.optional(s.string()),
      xAmzCredential: s.optional(s.string()),
      xAmzSecurityToken: s.optional(s.string()),
      xAmzSignature: s.optional(s.string()),
      xAmzSignedHeaders: s.optional(s.string()),
    }),
  );

  export class DeleteMitigationActionError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteMitigationActionError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type DescribeMitigationActionRequest = {
    /** The friendly name that uniquely identifies the mitigation action. */
    actionName: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const describeMitigationActionRequestSchema: Schema<DescribeMitigationActionRequest> = s.lazySchema(
    () =>
      s.object<DescribeMitigationActionRequest>({
        actionName: s.string().check(s.maxLength(128), s.pattern("[a-zA-Z0-9_-]+")),
        xAmzContentSha256: s.optional(s.string()),
        xAmzDate: s.optional(s.string()),
        xAmzAlgorithm: s.optional(s.string()),
        xAmzCredential: s.optional(s.string()),
        xAmzSecurityToken: s.optional(s.string()),
        xAmzSignature: s.optional(s.string()),
        xAmzSignedHeaders: s.optional(s.string()),
      }),
  );

  export class DescribeMitigationActionError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeMitigationActionError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type ListMitigationActionsRequest = {
    /** Specify a value to limit the result to mitigation actions with a specific action type. */
    actionType?: MitigationActionType;
    /** The maximum number of results to return at one time. The default is 25. */
    maxResults?: number;
    /** The token for the next set of results. */
    nextToken?: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const listMitigationActionsRequestSchema: Schema<ListMitigationActionsRequest> = s.lazySchema(() =>
    s.object<ListMitigationActionsRequest>({
      actionType: s.optional(s.lazy(() => mitigationActionTypeSchema)),
      maxResults: s.optional(s.int().check(s.gte(1), s.lte(250))),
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

  export class ListMitigationActionsError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListMitigationActionsError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type UpdateMitigationActionRequest = {
    /**
     * The friendly name for the mitigation action. You cannot change the name by using
     * <code>UpdateMitigationAction</code>. Instead, you must delete and recreate the mitigation
     * action with the new name.
     */
    actionName: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
    body: MitigationactionsActionsRequestUpdateMitigationAction;
  };

  export const updateMitigationActionRequestSchema: Schema<UpdateMitigationActionRequest> = s.lazySchema(() =>
    s.object<UpdateMitigationActionRequest>({
      actionName: s.string().check(s.maxLength(128), s.pattern("[a-zA-Z0-9_-]+")),
      xAmzContentSha256: s.optional(s.string()),
      xAmzDate: s.optional(s.string()),
      xAmzAlgorithm: s.optional(s.string()),
      xAmzCredential: s.optional(s.string()),
      xAmzSecurityToken: s.optional(s.string()),
      xAmzSignature: s.optional(s.string()),
      xAmzSignedHeaders: s.optional(s.string()),
      body: mitigationactionsActionsRequestUpdateMitigationActionSchema,
    }),
  );

  export class UpdateMitigationActionError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateMitigationActionError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
    ];
  }
}
