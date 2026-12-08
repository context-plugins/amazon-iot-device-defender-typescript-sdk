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
  listPrincipalPoliciesResponseInternalSchema,
  type ListPrincipalPoliciesResponse,
} from "../models/list-principal-policies-response.js";
import type { Servers } from "../servers.js";

export class PrincipalPolicies {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Amazon IoT Device Defender Attach Principal Policy
   *
   * @remarks
   * Attaches the specified policy to the specified principal (certificate or other credential).
   *
   * Note: This action is deprecated and works as expected for backward compatibility, but we won't
   * add enhancements. Use AttachPolicy instead.
   *
   * Requires permission to access the AttachPrincipalPolicy action.
   *
   * @returns Success
   *
   * @throws {@link PrincipalPolicies.AttachPrincipalPolicyError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   *
   * @deprecated
   */
  attachPrincipalPolicy(
    request: PrincipalPolicies.AttachPrincipalPolicyRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, PrincipalPolicies.AttachPrincipalPolicyError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/principal-policies/{policyName}#x-amzn-iot-principal"),
        auth: this.#auth.hmac,
        pathParams: [{ name: "policyName", value: request.policyName, schema: s.string() }],
        query: [],
        headers: [
          { name: "x-amzn-iot-principal", value: request.xAmznIotPrincipal, schema: s.string() },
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
        errorFactory: PrincipalPolicies.AttachPrincipalPolicyError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Detach Principal Policy
   *
   * @remarks
   * Removes the specified policy from the specified certificate.
   *
   * Note: This action is deprecated and works as expected for backward compatibility, but we won't
   * add enhancements. Use DetachPolicy instead.
   *
   * Requires permission to access the DetachPrincipalPolicy action.
   *
   * @returns Success
   *
   * @throws {@link PrincipalPolicies.DetachPrincipalPolicyError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   *
   * @deprecated
   */
  detachPrincipalPolicy(
    request: PrincipalPolicies.DetachPrincipalPolicyRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, PrincipalPolicies.DetachPrincipalPolicyError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/principal-policies/{policyName}#x-amzn-iot-principal"),
        auth: this.#auth.hmac,
        pathParams: [{ name: "policyName", value: request.policyName, schema: s.string() }],
        query: [],
        headers: [
          { name: "x-amzn-iot-principal", value: request.xAmznIotPrincipal, schema: s.string() },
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
        errorFactory: PrincipalPolicies.DetachPrincipalPolicyError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender List Principal Policies
   *
   * @remarks
   * Lists the policies attached to the specified principal. If you use an Cognito identity, the ID
   * must be in AmazonCognito Identity format.
   *
   * Note: This action is deprecated and works as expected for backward compatibility, but we won't
   * add enhancements. Use ListAttachedPolicies instead.
   *
   * Requires permission to access the ListPrincipalPolicies action.
   *
   * @returns Success
   *
   * @throws {@link PrincipalPolicies.ListPrincipalPoliciesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   *
   * @deprecated
   */
  listPrincipalPolicies(
    request: PrincipalPolicies.ListPrincipalPoliciesRequest,
    options?: RequestOptions,
  ): ApiPromise<ListPrincipalPoliciesResponse, PrincipalPolicies.ListPrincipalPoliciesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/principal-policies#x-amzn-iot-principal"),
        auth: this.#auth.hmac,
        pathParams: [],
        query: [
          { name: "marker", value: request.marker, schema: s.optional(s.string()) },
          { name: "pageSize", value: request.pageSize, schema: s.optional(s.int()) },
          { name: "isAscendingOrder", value: request.isAscendingOrder, schema: s.optional(s.boolean()) },
        ],
        headers: [
          { name: "x-amzn-iot-principal", value: request.xAmznIotPrincipal, schema: s.string() },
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
        success: { kind: "json", schema: listPrincipalPoliciesResponseInternalSchema },
        errorFactory: PrincipalPolicies.ListPrincipalPoliciesError,
      },
      options,
    );
  }
}

export namespace PrincipalPolicies {
  export type AttachPrincipalPolicyRequest = {
    /** The policy name. */
    policyName: string;
    /**
     * The principal, which can be a certificate ARN (as returned from the CreateCertificate
     * operation) or an Amazon Cognito ID.
     */
    xAmznIotPrincipal: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const attachPrincipalPolicyRequestSchema: Schema<AttachPrincipalPolicyRequest> = s.lazySchema(() =>
    s.object<AttachPrincipalPolicyRequest>({
      policyName: s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[\\w+=,.@-]+")),
      xAmznIotPrincipal: s.string(),
      xAmzContentSha256: s.optional(s.string()),
      xAmzDate: s.optional(s.string()),
      xAmzAlgorithm: s.optional(s.string()),
      xAmzCredential: s.optional(s.string()),
      xAmzSecurityToken: s.optional(s.string()),
      xAmzSignature: s.optional(s.string()),
      xAmzSignedHeaders: s.optional(s.string()),
    }),
  );

  export class AttachPrincipalPolicyError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Declared<"error484", unknown>
      | Declared<"error485", unknown>
      | Declared<"error486", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<AttachPrincipalPolicyError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
      { on: 484, kind: "error484", decode: { kind: "json", schema: s.unknown() } },
      { on: 485, kind: "error485", decode: { kind: "json", schema: s.unknown() } },
      { on: 486, kind: "error486", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type DetachPrincipalPolicyRequest = {
    /** The name of the policy to detach. */
    policyName: string;
    /**
     * <p>The principal.</p> <p>Valid principals are CertificateArn
     * (arn:aws:iot:<i>region</i>:<i>accountId</i>:cert/<i>certificateId</i>), thingGroupArn
     * (arn:aws:iot:<i>region</i>:<i>accountId</i>:thinggroup/<i>groupName</i>) and CognitoId
     * (<i>region</i>:<i>id</i>).</p>
     */
    xAmznIotPrincipal: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const detachPrincipalPolicyRequestSchema: Schema<DetachPrincipalPolicyRequest> = s.lazySchema(() =>
    s.object<DetachPrincipalPolicyRequest>({
      policyName: s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[\\w+=,.@-]+")),
      xAmznIotPrincipal: s.string(),
      xAmzContentSha256: s.optional(s.string()),
      xAmzDate: s.optional(s.string()),
      xAmzAlgorithm: s.optional(s.string()),
      xAmzCredential: s.optional(s.string()),
      xAmzSecurityToken: s.optional(s.string()),
      xAmzSignature: s.optional(s.string()),
      xAmzSignedHeaders: s.optional(s.string()),
    }),
  );

  export class DetachPrincipalPolicyError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Declared<"error484", unknown>
      | Declared<"error485", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<DetachPrincipalPolicyError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
      { on: 484, kind: "error484", decode: { kind: "json", schema: s.unknown() } },
      { on: 485, kind: "error485", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type ListPrincipalPoliciesRequest = {
    /** The marker for the next set of results. */
    marker?: string;
    /** The result page size. */
    pageSize?: number;
    /**
     * Specifies the order for results. If true, results are returned in ascending creation order.
     */
    isAscendingOrder?: boolean;
    /**
     * The principal. Valid principals are CertificateArn
     * (arn:aws:iot:<i>region</i>:<i>accountId</i>:cert/<i>certificateId</i>), thingGroupArn
     * (arn:aws:iot:<i>region</i>:<i>accountId</i>:thinggroup/<i>groupName</i>) and CognitoId
     * (<i>region</i>:<i>id</i>).
     */
    xAmznIotPrincipal: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const listPrincipalPoliciesRequestSchema: Schema<ListPrincipalPoliciesRequest> = s.lazySchema(() =>
    s.object<ListPrincipalPoliciesRequest>({
      marker: s.optional(s.string().check(s.maxLength(1024), s.pattern("[A-Za-z0-9+/]+={0,2}"))),
      pageSize: s.optional(s.int().check(s.gte(1), s.lte(250))),
      isAscendingOrder: s.optional(s.boolean()),
      xAmznIotPrincipal: s.string(),
      xAmzContentSha256: s.optional(s.string()),
      xAmzDate: s.optional(s.string()),
      xAmzAlgorithm: s.optional(s.string()),
      xAmzCredential: s.optional(s.string()),
      xAmzSecurityToken: s.optional(s.string()),
      xAmzSignature: s.optional(s.string()),
      xAmzSignedHeaders: s.optional(s.string()),
    }),
  );

  export class ListPrincipalPoliciesError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Declared<"error484", unknown>
      | Declared<"error485", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListPrincipalPoliciesError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
      { on: 484, kind: "error484", decode: { kind: "json", schema: s.unknown() } },
      { on: 485, kind: "error485", decode: { kind: "json", schema: s.unknown() } },
    ];
  }
}
