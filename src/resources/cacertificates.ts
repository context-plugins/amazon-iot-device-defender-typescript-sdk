import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  listCaCertificatesResponseInternalSchema,
  type ListCaCertificatesResponse,
} from "../models/list-ca-certificates-response.js";
import type { Servers } from "../servers.js";

export class Cacertificates {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Amazon IoT Device Defender List C a Certificates
   *
   * @remarks
   * Lists the CA certificates registered for your Amazon Web Services account.
   *
   * The results are paginated with a default page size of 25. You can use the returned marker to
   * retrieve additional results.
   *
   * Requires permission to access the ListCACertificates action.
   *
   * @returns Success
   *
   * @throws {@link Cacertificates.ListCaCertificatesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listCaCertificates(
    request: Cacertificates.ListCaCertificatesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListCaCertificatesResponse, Cacertificates.ListCaCertificatesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/cacertificates"),
        auth: this.#auth.hmac,
        pathParams: [],
        query: [
          { name: "pageSize", value: request.pageSize, schema: s.optional(s.int()) },
          { name: "marker", value: request.marker, schema: s.optional(s.string()) },
          { name: "isAscendingOrder", value: request.isAscendingOrder, schema: s.optional(s.boolean()) },
          { name: "templateName", value: request.templateName, schema: s.optional(s.string()) },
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
        success: { kind: "json", schema: listCaCertificatesResponseInternalSchema },
        errorFactory: Cacertificates.ListCaCertificatesError,
      },
      options,
    );
  }
}

export namespace Cacertificates {
  export type ListCaCertificatesRequest = {
    /** The result page size. */
    pageSize?: number;
    /** The marker for the next set of results. */
    marker?: string;
    /** Determines the order of the results. */
    isAscendingOrder?: boolean;
    /** The name of the provisioning template. */
    templateName?: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const listCaCertificatesRequestSchema: Schema<ListCaCertificatesRequest> = s.lazySchema(() =>
    s.object<ListCaCertificatesRequest>({
      pageSize: s.optional(s.int().check(s.gte(1), s.lte(250))),
      marker: s.optional(s.string().check(s.maxLength(1024), s.pattern("[A-Za-z0-9+/]+={0,2}"))),
      isAscendingOrder: s.optional(s.boolean()),
      templateName: s.optional(
        s.string().check(s.minLength(1), s.maxLength(36), s.pattern("^[0-9A-Za-z_-]+$")),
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

  export class ListCaCertificatesError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Declared<"error484", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListCaCertificatesError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
      { on: 484, kind: "error484", decode: { kind: "json", schema: s.unknown() } },
    ];
  }
}
