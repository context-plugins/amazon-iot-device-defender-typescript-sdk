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
  createPolicyResponseInternalSchema,
  type CreatePolicyResponse,
} from "../models/create-policy-response.js";
import {
  createPolicyVersionResponseInternalSchema,
  type CreatePolicyVersionResponse,
} from "../models/create-policy-version-response.js";
import { getPolicyResponseInternalSchema, type GetPolicyResponse } from "../models/get-policy-response.js";
import {
  getPolicyVersionResponseInternalSchema,
  type GetPolicyVersionResponse,
} from "../models/get-policy-version-response.js";
import {
  listPoliciesResponseInternalSchema,
  type ListPoliciesResponse,
} from "../models/list-policies-response.js";
import {
  listPolicyVersionsResponseInternalSchema,
  type ListPolicyVersionsResponse,
} from "../models/list-policy-versions-response.js";
import {
  policiesRequestInternalSchema,
  policiesRequestSchema,
  type PoliciesRequest,
} from "../models/policies-request.js";
import {
  policiesVersionRequestInternalSchema,
  policiesVersionRequestSchema,
  type PoliciesVersionRequest,
} from "../models/policies-version-request.js";
import type { Servers } from "../servers.js";

export class Policies {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Amazon IoT Device Defender Create Policy
   *
   * @remarks
   * Creates an IoT policy.
   *
   * The created policy is the default version for the policy. This operation creates a policy
   * version with a version identifier of 1 and sets 1 as the policy's default version.
   *
   * Requires permission to access the CreatePolicy action.
   *
   * @returns Success
   *
   * @throws {@link Policies.CreatePolicyError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createPolicy(
    request: Policies.CreatePolicyRequest,
    options?: RequestOptions,
  ): ApiPromise<CreatePolicyResponse, Policies.CreatePolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/policies/{policyName}"),
        auth: this.#auth.hmac,
        pathParams: [{ name: "policyName", value: request.policyName, schema: s.string() }],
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
        body: { kind: "json", value: request.body, schema: policiesRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: createPolicyResponseInternalSchema },
        errorFactory: Policies.CreatePolicyError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Create Policy Version
   *
   * @remarks
   * Creates a new version of the specified IoT policy. To update a policy, create a new policy
   * version. A managed policy can have up to five versions. If the policy has five versions, you
   * must use DeletePolicyVersion to delete an existing version before you create a new one.
   *
   * Optionally, you can set the new version as the policy's default version. The default version is
   * the operative version (that is, the version that is in effect for the certificates to which the
   * policy is attached).
   *
   * Requires permission to access the CreatePolicyVersion action.
   *
   * @returns Success
   *
   * @throws {@link Policies.CreatePolicyVersionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createPolicyVersion(
    request: Policies.CreatePolicyVersionRequest,
    options?: RequestOptions,
  ): ApiPromise<CreatePolicyVersionResponse, Policies.CreatePolicyVersionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/policies/{policyName}/version"),
        auth: this.#auth.hmac,
        pathParams: [{ name: "policyName", value: request.policyName, schema: s.string() }],
        query: [{ name: "setAsDefault", value: request.setAsDefault, schema: s.optional(s.boolean()) }],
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
        body: { kind: "json", value: request.body, schema: policiesVersionRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: createPolicyVersionResponseInternalSchema },
        errorFactory: Policies.CreatePolicyVersionError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Delete Policy
   *
   * @remarks
   * Deletes the specified policy.
   *
   * A policy cannot be deleted if it has non-default versions or it is attached to any certificate.
   *
   * To delete a policy, use the DeletePolicyVersion action to delete all non-default versions of
   * the policy; use the DetachPolicy action to detach the policy from any certificate; and then use
   * the DeletePolicy action to delete the policy.
   *
   * When a policy is deleted using DeletePolicy, its default version is deleted with it.
   *
   * Because of the distributed nature of Amazon Web Services, it can take up to five minutes after
   * a policy is detached before it's ready to be deleted.
   *
   * Requires permission to access the DeletePolicy action.
   *
   * @returns Success
   *
   * @throws {@link Policies.DeletePolicyError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deletePolicy(
    request: Policies.DeletePolicyRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Policies.DeletePolicyError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/policies/{policyName}"),
        auth: this.#auth.hmac,
        pathParams: [{ name: "policyName", value: request.policyName, schema: s.string() }],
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
        success: { kind: "empty" },
        errorFactory: Policies.DeletePolicyError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Delete Policy Version
   *
   * @remarks
   * Deletes the specified version of the specified policy. You cannot delete the default version of
   * a policy using this action. To delete the default version of a policy, use DeletePolicy. To
   * find out which version of a policy is marked as the default version, use ListPolicyVersions.
   *
   * Requires permission to access the DeletePolicyVersion action.
   *
   * @returns Success
   *
   * @throws {@link Policies.DeletePolicyVersionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deletePolicyVersion(
    request: Policies.DeletePolicyVersionRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Policies.DeletePolicyVersionError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/policies/{policyName}/version/{policyVersionId}"),
        auth: this.#auth.hmac,
        pathParams: [
          { name: "policyName", value: request.policyName, schema: s.string() },
          { name: "policyVersionId", value: request.policyVersionId, schema: s.string() },
        ],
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
        success: { kind: "empty" },
        errorFactory: Policies.DeletePolicyVersionError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Get Policy
   *
   * @remarks
   * Gets information about the specified policy with the policy document of the default version.
   *
   * Requires permission to access the GetPolicy action.
   *
   * @returns Success
   *
   * @throws {@link Policies.GetPolicyError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getPolicy(
    request: Policies.GetPolicyRequest,
    options?: RequestOptions,
  ): ApiPromise<GetPolicyResponse, Policies.GetPolicyError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/policies/{policyName}"),
        auth: this.#auth.hmac,
        pathParams: [{ name: "policyName", value: request.policyName, schema: s.string() }],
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
        success: { kind: "json", schema: getPolicyResponseInternalSchema },
        errorFactory: Policies.GetPolicyError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Get Policy Version
   *
   * @remarks
   * Gets information about the specified policy version.
   *
   * Requires permission to access the GetPolicyVersion action.
   *
   * @returns Success
   *
   * @throws {@link Policies.GetPolicyVersionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getPolicyVersion(
    request: Policies.GetPolicyVersionRequest,
    options?: RequestOptions,
  ): ApiPromise<GetPolicyVersionResponse, Policies.GetPolicyVersionError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/policies/{policyName}/version/{policyVersionId}"),
        auth: this.#auth.hmac,
        pathParams: [
          { name: "policyName", value: request.policyName, schema: s.string() },
          { name: "policyVersionId", value: request.policyVersionId, schema: s.string() },
        ],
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
        success: { kind: "json", schema: getPolicyVersionResponseInternalSchema },
        errorFactory: Policies.GetPolicyVersionError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender List Policies
   *
   * @remarks
   * Lists your policies.
   *
   * Requires permission to access the ListPolicies action.
   *
   * @returns Success
   *
   * @throws {@link Policies.ListPoliciesError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listPolicies(
    request: Policies.ListPoliciesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListPoliciesResponse, Policies.ListPoliciesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/policies"),
        auth: this.#auth.hmac,
        pathParams: [],
        query: [
          { name: "marker", value: request.marker, schema: s.optional(s.string()) },
          { name: "pageSize", value: request.pageSize, schema: s.optional(s.int()) },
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
        success: { kind: "json", schema: listPoliciesResponseInternalSchema },
        errorFactory: Policies.ListPoliciesError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender List Policy Versions
   *
   * @remarks
   * Lists the versions of the specified policy and identifies the default version.
   *
   * Requires permission to access the ListPolicyVersions action.
   *
   * @returns Success
   *
   * @throws {@link Policies.ListPolicyVersionsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listPolicyVersions(
    request: Policies.ListPolicyVersionsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListPolicyVersionsResponse, Policies.ListPolicyVersionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/policies/{policyName}/version"),
        auth: this.#auth.hmac,
        pathParams: [{ name: "policyName", value: request.policyName, schema: s.string() }],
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
        success: { kind: "json", schema: listPolicyVersionsResponseInternalSchema },
        errorFactory: Policies.ListPolicyVersionsError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Set Default Policy Version
   *
   * @remarks
   * Sets the specified version of the specified policy as the policy's default (operative) version.
   * This action affects all certificates to which the policy is attached. To list the principals
   * the policy is attached to, use the ListPrincipalPolicies action.
   *
   * Requires permission to access the SetDefaultPolicyVersion action.
   *
   * @returns Success
   *
   * @throws {@link Policies.SetDefaultPolicyVersionError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  setDefaultPolicyVersion(
    request: Policies.SetDefaultPolicyVersionRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Policies.SetDefaultPolicyVersionError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/policies/{policyName}/version/{policyVersionId}"),
        auth: this.#auth.hmac,
        pathParams: [
          { name: "policyName", value: request.policyName, schema: s.string() },
          { name: "policyVersionId", value: request.policyVersionId, schema: s.string() },
        ],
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
        success: { kind: "empty" },
        errorFactory: Policies.SetDefaultPolicyVersionError,
      },
      options,
    );
  }
}

export namespace Policies {
  export type CreatePolicyRequest = {
    /** The policy name. */
    policyName: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
    body: PoliciesRequest;
  };

  export const createPolicyRequestSchema: Schema<CreatePolicyRequest> = s.lazySchema(() =>
    s.object<CreatePolicyRequest>({
      policyName: s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[\\w+=,.@-]+")),
      xAmzContentSha256: s.optional(s.string()),
      xAmzDate: s.optional(s.string()),
      xAmzAlgorithm: s.optional(s.string()),
      xAmzCredential: s.optional(s.string()),
      xAmzSecurityToken: s.optional(s.string()),
      xAmzSignature: s.optional(s.string()),
      xAmzSignedHeaders: s.optional(s.string()),
      body: policiesRequestSchema,
    }),
  );

  export class CreatePolicyError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Declared<"error484", unknown>
      | Declared<"error485", unknown>
      | Declared<"error486", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreatePolicyError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
      { on: 484, kind: "error484", decode: { kind: "json", schema: s.unknown() } },
      { on: 485, kind: "error485", decode: { kind: "json", schema: s.unknown() } },
      { on: 486, kind: "error486", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type CreatePolicyVersionRequest = {
    /** The policy name. */
    policyName: string;
    /**
     * Specifies whether the policy version is set as the default. When this parameter is true, the
     * new policy version becomes the operative version (that is, the version that is in effect for
     * the certificates to which the policy is attached).
     */
    setAsDefault?: boolean;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
    body: PoliciesVersionRequest;
  };

  export const createPolicyVersionRequestSchema: Schema<CreatePolicyVersionRequest> = s.lazySchema(() =>
    s.object<CreatePolicyVersionRequest>({
      policyName: s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[\\w+=,.@-]+")),
      setAsDefault: s.optional(s.boolean()),
      xAmzContentSha256: s.optional(s.string()),
      xAmzDate: s.optional(s.string()),
      xAmzAlgorithm: s.optional(s.string()),
      xAmzCredential: s.optional(s.string()),
      xAmzSecurityToken: s.optional(s.string()),
      xAmzSignature: s.optional(s.string()),
      xAmzSignedHeaders: s.optional(s.string()),
      body: policiesVersionRequestSchema,
    }),
  );

  export class CreatePolicyVersionError extends ApiError {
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

    static readonly errors: ErrorDecoders<CreatePolicyVersionError> = [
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

  export type DeletePolicyRequest = {
    /** The name of the policy to delete. */
    policyName: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const deletePolicyRequestSchema: Schema<DeletePolicyRequest> = s.lazySchema(() =>
    s.object<DeletePolicyRequest>({
      policyName: s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[\\w+=,.@-]+")),
      xAmzContentSha256: s.optional(s.string()),
      xAmzDate: s.optional(s.string()),
      xAmzAlgorithm: s.optional(s.string()),
      xAmzCredential: s.optional(s.string()),
      xAmzSecurityToken: s.optional(s.string()),
      xAmzSignature: s.optional(s.string()),
      xAmzSignedHeaders: s.optional(s.string()),
    }),
  );

  export class DeletePolicyError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Declared<"error484", unknown>
      | Declared<"error485", unknown>
      | Declared<"error486", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeletePolicyError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
      { on: 484, kind: "error484", decode: { kind: "json", schema: s.unknown() } },
      { on: 485, kind: "error485", decode: { kind: "json", schema: s.unknown() } },
      { on: 486, kind: "error486", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type DeletePolicyVersionRequest = {
    /** The name of the policy. */
    policyName: string;
    /** The policy version ID. */
    policyVersionId: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const deletePolicyVersionRequestSchema: Schema<DeletePolicyVersionRequest> = s.lazySchema(() =>
    s.object<DeletePolicyVersionRequest>({
      policyName: s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[\\w+=,.@-]+")),
      policyVersionId: s.string().check(s.pattern("[0-9]+")),
      xAmzContentSha256: s.optional(s.string()),
      xAmzDate: s.optional(s.string()),
      xAmzAlgorithm: s.optional(s.string()),
      xAmzCredential: s.optional(s.string()),
      xAmzSecurityToken: s.optional(s.string()),
      xAmzSignature: s.optional(s.string()),
      xAmzSignedHeaders: s.optional(s.string()),
    }),
  );

  export class DeletePolicyVersionError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Declared<"error484", unknown>
      | Declared<"error485", unknown>
      | Declared<"error486", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeletePolicyVersionError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
      { on: 484, kind: "error484", decode: { kind: "json", schema: s.unknown() } },
      { on: 485, kind: "error485", decode: { kind: "json", schema: s.unknown() } },
      { on: 486, kind: "error486", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type GetPolicyRequest = {
    /** The name of the policy. */
    policyName: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const getPolicyRequestSchema: Schema<GetPolicyRequest> = s.lazySchema(() =>
    s.object<GetPolicyRequest>({
      policyName: s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[\\w+=,.@-]+")),
      xAmzContentSha256: s.optional(s.string()),
      xAmzDate: s.optional(s.string()),
      xAmzAlgorithm: s.optional(s.string()),
      xAmzCredential: s.optional(s.string()),
      xAmzSecurityToken: s.optional(s.string()),
      xAmzSignature: s.optional(s.string()),
      xAmzSignedHeaders: s.optional(s.string()),
    }),
  );

  export class GetPolicyError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Declared<"error484", unknown>
      | Declared<"error485", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetPolicyError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
      { on: 484, kind: "error484", decode: { kind: "json", schema: s.unknown() } },
      { on: 485, kind: "error485", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type GetPolicyVersionRequest = {
    /** The name of the policy. */
    policyName: string;
    /** The policy version ID. */
    policyVersionId: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const getPolicyVersionRequestSchema: Schema<GetPolicyVersionRequest> = s.lazySchema(() =>
    s.object<GetPolicyVersionRequest>({
      policyName: s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[\\w+=,.@-]+")),
      policyVersionId: s.string().check(s.pattern("[0-9]+")),
      xAmzContentSha256: s.optional(s.string()),
      xAmzDate: s.optional(s.string()),
      xAmzAlgorithm: s.optional(s.string()),
      xAmzCredential: s.optional(s.string()),
      xAmzSecurityToken: s.optional(s.string()),
      xAmzSignature: s.optional(s.string()),
      xAmzSignedHeaders: s.optional(s.string()),
    }),
  );

  export class GetPolicyVersionError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Declared<"error484", unknown>
      | Declared<"error485", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetPolicyVersionError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
      { on: 484, kind: "error484", decode: { kind: "json", schema: s.unknown() } },
      { on: 485, kind: "error485", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type ListPoliciesRequest = {
    /** The marker for the next set of results. */
    marker?: string;
    /** The result page size. */
    pageSize?: number;
    /**
     * Specifies the order for results. If true, the results are returned in ascending creation
     * order.
     */
    isAscendingOrder?: boolean;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const listPoliciesRequestSchema: Schema<ListPoliciesRequest> = s.lazySchema(() =>
    s.object<ListPoliciesRequest>({
      marker: s.optional(s.string().check(s.maxLength(1024), s.pattern("[A-Za-z0-9+/]+={0,2}"))),
      pageSize: s.optional(s.int().check(s.gte(1), s.lte(250))),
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

  export class ListPoliciesError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Declared<"error484", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListPoliciesError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
      { on: 484, kind: "error484", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type ListPolicyVersionsRequest = {
    /** The policy name. */
    policyName: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const listPolicyVersionsRequestSchema: Schema<ListPolicyVersionsRequest> = s.lazySchema(() =>
    s.object<ListPolicyVersionsRequest>({
      policyName: s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[\\w+=,.@-]+")),
      xAmzContentSha256: s.optional(s.string()),
      xAmzDate: s.optional(s.string()),
      xAmzAlgorithm: s.optional(s.string()),
      xAmzCredential: s.optional(s.string()),
      xAmzSecurityToken: s.optional(s.string()),
      xAmzSignature: s.optional(s.string()),
      xAmzSignedHeaders: s.optional(s.string()),
    }),
  );

  export class ListPolicyVersionsError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Declared<"error484", unknown>
      | Declared<"error485", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListPolicyVersionsError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
      { on: 484, kind: "error484", decode: { kind: "json", schema: s.unknown() } },
      { on: 485, kind: "error485", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type SetDefaultPolicyVersionRequest = {
    /** The policy name. */
    policyName: string;
    /** The policy version ID. */
    policyVersionId: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const setDefaultPolicyVersionRequestSchema: Schema<SetDefaultPolicyVersionRequest> = s.lazySchema(
    () =>
      s.object<SetDefaultPolicyVersionRequest>({
        policyName: s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[\\w+=,.@-]+")),
        policyVersionId: s.string().check(s.pattern("[0-9]+")),
        xAmzContentSha256: s.optional(s.string()),
        xAmzDate: s.optional(s.string()),
        xAmzAlgorithm: s.optional(s.string()),
        xAmzCredential: s.optional(s.string()),
        xAmzSecurityToken: s.optional(s.string()),
        xAmzSignature: s.optional(s.string()),
        xAmzSignedHeaders: s.optional(s.string()),
      }),
  );

  export class SetDefaultPolicyVersionError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Declared<"error484", unknown>
      | Declared<"error485", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<SetDefaultPolicyVersionError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
      { on: 484, kind: "error484", decode: { kind: "json", schema: s.unknown() } },
      { on: 485, kind: "error485", decode: { kind: "json", schema: s.unknown() } },
    ];
  }
}
