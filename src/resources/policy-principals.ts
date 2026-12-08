import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  listPolicyPrincipalsResponseInternalSchema,
  type ListPolicyPrincipalsResponse,
} from "../models/list-policy-principals-response.js";
import type { Servers } from "../servers.js";

export class PolicyPrincipals {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Amazon IoT Device Defender List Policy Principals
   *
   * @remarks
   * Lists the principals associated with the specified policy.
   *
   * Note: This action is deprecated and works as expected for backward compatibility, but we won't
   * add enhancements. Use ListTargetsForPolicy instead.
   *
   * Requires permission to access the ListPolicyPrincipals action.
   *
   * @returns Success
   *
   * @throws {@link PolicyPrincipals.ListPolicyPrincipalsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   *
   * @deprecated
   */
  listPolicyPrincipals(
    request: PolicyPrincipals.ListPolicyPrincipalsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListPolicyPrincipalsResponse, PolicyPrincipals.ListPolicyPrincipalsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/policy-principals#x-amzn-iot-policy"),
        auth: this.#auth.hmac,
        pathParams: [],
        query: [
          { name: "marker", value: request.marker, schema: s.optional(s.string()) },
          { name: "pageSize", value: request.pageSize, schema: s.optional(s.int()) },
          { name: "isAscendingOrder", value: request.isAscendingOrder, schema: s.optional(s.boolean()) },
        ],
        headers: [
          { name: "x-amzn-iot-policy", value: request.xAmznIotPolicy, schema: s.string() },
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
        success: { kind: "json", schema: listPolicyPrincipalsResponseInternalSchema },
        errorFactory: PolicyPrincipals.ListPolicyPrincipalsError,
      },
      options,
    );
  }
}

export namespace PolicyPrincipals {
  export type ListPolicyPrincipalsRequest = {
    /** The marker for the next set of results. */
    marker?: string;
    /** The result page size. */
    pageSize?: number;
    /**
     * Specifies the order for results. If true, the results are returned in ascending creation
     * order.
     */
    isAscendingOrder?: boolean;
    /** The policy name. */
    xAmznIotPolicy: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const listPolicyPrincipalsRequestSchema: Schema<ListPolicyPrincipalsRequest> = s.lazySchema(() =>
    s.object<ListPolicyPrincipalsRequest>({
      marker: s.optional(s.string().check(s.maxLength(1024), s.pattern("[A-Za-z0-9+/]+={0,2}"))),
      pageSize: s.optional(s.int().check(s.gte(1), s.lte(250))),
      isAscendingOrder: s.optional(s.boolean()),
      xAmznIotPolicy: s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[\\w+=,.@-]+")),
      xAmzContentSha256: s.optional(s.string()),
      xAmzDate: s.optional(s.string()),
      xAmzAlgorithm: s.optional(s.string()),
      xAmzCredential: s.optional(s.string()),
      xAmzSecurityToken: s.optional(s.string()),
      xAmzSignature: s.optional(s.string()),
      xAmzSignedHeaders: s.optional(s.string()),
    }),
  );

  export class ListPolicyPrincipalsError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Declared<"error484", unknown>
      | Declared<"error485", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListPolicyPrincipalsError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
      { on: 484, kind: "error484", decode: { kind: "json", schema: s.unknown() } },
      { on: 485, kind: "error485", decode: { kind: "json", schema: s.unknown() } },
    ];
  }
}
