import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  listPrincipalThingsResponseInternalSchema,
  type ListPrincipalThingsResponse,
} from "../models/list-principal-things-response.js";
import type { Servers } from "../servers.js";

export class Principals {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Amazon IoT Device Defender List Principal Things
   *
   * @remarks
   * Lists the things associated with the specified principal. A principal can be X.509
   * certificates, IAM users, groups, and roles, Amazon Cognito identities or federated identities.
   *
   * Requires permission to access the ListPrincipalThings action.
   *
   * @returns Success
   *
   * @throws {@link Principals.ListPrincipalThingsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listPrincipalThings(
    request: Principals.ListPrincipalThingsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListPrincipalThingsResponse, Principals.ListPrincipalThingsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/principals/things#x-amzn-principal"),
        auth: this.#auth.hmac,
        pathParams: [],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [
          { name: "x-amzn-principal", value: request.xAmznPrincipal, schema: s.string() },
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
        success: { kind: "json", schema: listPrincipalThingsResponseInternalSchema },
        errorFactory: Principals.ListPrincipalThingsError,
      },
      options,
    );
  }
}

export namespace Principals {
  export type ListPrincipalThingsRequest = {
    /**
     * To retrieve the next set of results, the <code>nextToken</code> value from a previous
     * response; otherwise <b>null</b> to receive the first set of results.
     */
    nextToken?: string;
    /** The maximum number of results to return in this operation. */
    maxResults?: number;
    /** The principal. */
    xAmznPrincipal: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const listPrincipalThingsRequestSchema: Schema<ListPrincipalThingsRequest> = s.lazySchema(() =>
    s.object<ListPrincipalThingsRequest>({
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int().check(s.gte(1), s.lte(250))),
      xAmznPrincipal: s.string(),
      xAmzContentSha256: s.optional(s.string()),
      xAmzDate: s.optional(s.string()),
      xAmzAlgorithm: s.optional(s.string()),
      xAmzCredential: s.optional(s.string()),
      xAmzSecurityToken: s.optional(s.string()),
      xAmzSignature: s.optional(s.string()),
      xAmzSignedHeaders: s.optional(s.string()),
    }),
  );

  export class ListPrincipalThingsError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Declared<"error484", unknown>
      | Declared<"error485", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListPrincipalThingsError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
      { on: 484, kind: "error484", decode: { kind: "json", schema: s.unknown() } },
      { on: 485, kind: "error485", decode: { kind: "json", schema: s.unknown() } },
    ];
  }
}
