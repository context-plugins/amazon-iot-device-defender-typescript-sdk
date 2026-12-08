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
  effectivePoliciesRequestSchema,
  type EffectivePoliciesRequest,
} from "../models/effective-policies-request.js";
import {
  getEffectivePoliciesResponseInternalSchema,
  type GetEffectivePoliciesResponse,
} from "../models/get-effective-policies-response.js";
import type { Servers } from "../servers.js";

export class EffectivePolicies {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Amazon IoT Device Defender Get Effective Policies
   *
   * @remarks
   * Gets a list of the policies that have an effect on the authorization behavior of the specified
   * device when it connects to the IoT device gateway.
   *
   * Requires permission to access the GetEffectivePolicies action.
   *
   * @returns Success
   *
   * @throws {@link EffectivePolicies.GetEffectivePoliciesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getEffectivePolicies(
    request: EffectivePolicies.GetEffectivePoliciesRequest,
    options?: RequestOptions,
  ): ApiPromise<GetEffectivePoliciesResponse, EffectivePolicies.GetEffectivePoliciesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/effective-policies"),
        auth: this.#auth.hmac,
        pathParams: [],
        query: [{ name: "thingName", value: request.thingName, schema: s.optional(s.string()) }],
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
        body: { kind: "json", value: request.body, schema: effectivePoliciesRequestSchema },
      },
      {
        success: { kind: "json", schema: getEffectivePoliciesResponseInternalSchema },
        errorFactory: EffectivePolicies.GetEffectivePoliciesError,
      },
      options,
    );
  }
}

export namespace EffectivePolicies {
  export type GetEffectivePoliciesRequest = {
    /** The thing name. */
    thingName?: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
    body: EffectivePoliciesRequest;
  };

  export const getEffectivePoliciesRequestSchema: Schema<GetEffectivePoliciesRequest> = s.lazySchema(() =>
    s.object<GetEffectivePoliciesRequest>({
      thingName: s.optional(s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+"))),
      xAmzContentSha256: s.optional(s.string()),
      xAmzDate: s.optional(s.string()),
      xAmzAlgorithm: s.optional(s.string()),
      xAmzCredential: s.optional(s.string()),
      xAmzSecurityToken: s.optional(s.string()),
      xAmzSignature: s.optional(s.string()),
      xAmzSignedHeaders: s.optional(s.string()),
      body: effectivePoliciesRequestSchema,
    }),
  );

  export class GetEffectivePoliciesError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Declared<"error484", unknown>
      | Declared<"error485", unknown>
      | Declared<"error486", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetEffectivePoliciesError> = [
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
