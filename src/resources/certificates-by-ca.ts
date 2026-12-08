import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  listCertificatesByCaResponseInternalSchema,
  type ListCertificatesByCaResponse,
} from "../models/list-certificates-by-ca-response.js";
import type { Servers } from "../servers.js";

export class CertificatesByCa {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Amazon IoT Device Defender List Certificates by C a
   *
   * @remarks
   * List the device certificates signed by the specified CA certificate.
   *
   * Requires permission to access the ListCertificatesByCA action.
   *
   * @returns Success
   *
   * @throws {@link CertificatesByCa.ListCertificatesByCaError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listCertificatesByCa(
    request: CertificatesByCa.ListCertificatesByCaRequest,
    options?: RequestOptions,
  ): ApiPromise<ListCertificatesByCaResponse, CertificatesByCa.ListCertificatesByCaError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/certificates-by-ca/{caCertificateId}"),
        auth: this.#auth.hmac,
        pathParams: [{ name: "caCertificateId", value: request.caCertificateId, schema: s.string() }],
        query: [
          { name: "pageSize", value: request.pageSize, schema: s.optional(s.int()) },
          { name: "marker", value: request.marker, schema: s.optional(s.string()) },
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
        success: { kind: "json", schema: listCertificatesByCaResponseInternalSchema },
        errorFactory: CertificatesByCa.ListCertificatesByCaError,
      },
      options,
    );
  }
}

export namespace CertificatesByCa {
  export type ListCertificatesByCaRequest = {
    /**
     * The ID of the CA certificate. This operation will list all registered device certificate that
     * were signed by this CA certificate.
     */
    caCertificateId: string;
    /** The result page size. */
    pageSize?: number;
    /** The marker for the next set of results. */
    marker?: string;
    /**
     * Specifies the order for results. If True, the results are returned in ascending order, based
     * on the creation date.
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

  export const listCertificatesByCaRequestSchema: Schema<ListCertificatesByCaRequest> = s.lazySchema(() =>
    s.object<ListCertificatesByCaRequest>({
      caCertificateId: s.string().check(s.minLength(64), s.maxLength(64), s.pattern("(0x)?[a-fA-F0-9]+")),
      pageSize: s.optional(s.int().check(s.gte(1), s.lte(250))),
      marker: s.optional(s.string().check(s.maxLength(1024), s.pattern("[A-Za-z0-9+/]+={0,2}"))),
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

  export class ListCertificatesByCaError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Declared<"error484", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListCertificatesByCaError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
      { on: 484, kind: "error484", decode: { kind: "json", schema: s.unknown() } },
    ];
  }
}
