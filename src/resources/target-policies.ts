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
  targetPoliciesRequestDetachPolicySchema,
  type TargetPoliciesRequestDetachPolicy,
} from "../models/target-policies-request-detach-policy.js";
import {
  targetPoliciesRequestSchema,
  type TargetPoliciesRequest,
} from "../models/target-policies-request.js";
import type { Servers } from "../servers.js";

export class TargetPolicies {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Amazon IoT Device Defender Attach Policy
   *
   * @remarks
   * Attaches the specified policy to the specified principal (certificate or other credential).
   *
   * Requires permission to access the AttachPolicy action.
   *
   * @returns Success
   *
   * @throws {@link TargetPolicies.AttachPolicyError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  attachPolicy(
    request: TargetPolicies.AttachPolicyRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, TargetPolicies.AttachPolicyError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/target-policies/{policyName}"),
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
        body: { kind: "json", value: request.body, schema: targetPoliciesRequestSchema },
      },
      {
        success: { kind: "empty" },
        errorFactory: TargetPolicies.AttachPolicyError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Detach Policy
   *
   * @remarks
   * Detaches a policy from the specified target.
   *
   * Because of the distributed nature of Amazon Web Services, it can take up to five minutes after
   * a policy is detached before it's ready to be deleted.
   *
   * Requires permission to access the DetachPolicy action.
   *
   * @returns Success
   *
   * @throws {@link TargetPolicies.DetachPolicyError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  detachPolicy(
    request: TargetPolicies.DetachPolicyRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, TargetPolicies.DetachPolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/target-policies/{policyName}"),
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
        body: { kind: "json", value: request.body, schema: targetPoliciesRequestDetachPolicySchema },
      },
      {
        success: { kind: "empty" },
        errorFactory: TargetPolicies.DetachPolicyError,
      },
      options,
    );
  }
}

export namespace TargetPolicies {
  export type AttachPolicyRequest = {
    /** The name of the policy to attach. */
    policyName: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
    body: TargetPoliciesRequest;
  };

  export const attachPolicyRequestSchema: Schema<AttachPolicyRequest> = s.lazySchema(() =>
    s.object<AttachPolicyRequest>({
      policyName: s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[\\w+=,.@-]+")),
      xAmzContentSha256: s.optional(s.string()),
      xAmzDate: s.optional(s.string()),
      xAmzAlgorithm: s.optional(s.string()),
      xAmzCredential: s.optional(s.string()),
      xAmzSecurityToken: s.optional(s.string()),
      xAmzSignature: s.optional(s.string()),
      xAmzSignedHeaders: s.optional(s.string()),
      body: targetPoliciesRequestSchema,
    }),
  );

  export class AttachPolicyError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Declared<"error484", unknown>
      | Declared<"error485", unknown>
      | Declared<"error486", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<AttachPolicyError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
      { on: 484, kind: "error484", decode: { kind: "json", schema: s.unknown() } },
      { on: 485, kind: "error485", decode: { kind: "json", schema: s.unknown() } },
      { on: 486, kind: "error486", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type DetachPolicyRequest = {
    /** The policy to detach. */
    policyName: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
    body: TargetPoliciesRequestDetachPolicy;
  };

  export const detachPolicyRequestSchema: Schema<DetachPolicyRequest> = s.lazySchema(() =>
    s.object<DetachPolicyRequest>({
      policyName: s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[\\w+=,.@-]+")),
      xAmzContentSha256: s.optional(s.string()),
      xAmzDate: s.optional(s.string()),
      xAmzAlgorithm: s.optional(s.string()),
      xAmzCredential: s.optional(s.string()),
      xAmzSecurityToken: s.optional(s.string()),
      xAmzSignature: s.optional(s.string()),
      xAmzSignedHeaders: s.optional(s.string()),
      body: targetPoliciesRequestDetachPolicySchema,
    }),
  );

  export class DetachPolicyError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Declared<"error484", unknown>
      | Declared<"error485", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<DetachPolicyError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
      { on: 484, kind: "error484", decode: { kind: "json", schema: s.unknown() } },
      { on: 485, kind: "error485", decode: { kind: "json", schema: s.unknown() } },
    ];
  }
}
