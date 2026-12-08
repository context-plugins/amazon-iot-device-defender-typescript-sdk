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
  rejectCertificateTransferRequestInternalSchema,
  rejectCertificateTransferRequestSchema,
  type RejectCertificateTransferRequest,
} from "../models/reject-certificate-transfer-request.js";
import type { Servers } from "../servers.js";

export class RejectCertificateTransfer {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Amazon IoT Device Defender Reject Certificate Transfer
   *
   * @remarks
   * Rejects a pending certificate transfer. After IoT rejects a certificate transfer, the
   * certificate status changes from PENDING_TRANSFER to INACTIVE.
   *
   * To check for pending certificate transfers, call ListCertificates to enumerate your
   * certificates.
   *
   * This operation can only be called by the transfer destination. After it is called, the
   * certificate will be returned to the source's account in the INACTIVE state.
   *
   * Requires permission to access the RejectCertificateTransfer action.
   *
   * @returns Success
   *
   * @throws {@link RejectCertificateTransfer.RejectCertificateTransferError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  rejectCertificateTransfer(
    request: RejectCertificateTransfer.RejectCertificateTransferRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, RejectCertificateTransfer.RejectCertificateTransferError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/reject-certificate-transfer/{certificateId}"),
        auth: this.#auth.hmac,
        pathParams: [{ name: "certificateId", value: request.certificateId, schema: s.string() }],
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
        body: { kind: "json", value: request.body, schema: rejectCertificateTransferRequestInternalSchema },
      },
      {
        success: { kind: "empty" },
        errorFactory: RejectCertificateTransfer.RejectCertificateTransferError,
      },
      options,
    );
  }
}

export namespace RejectCertificateTransfer {
  export type RejectCertificateTransferRequestParams = {
    /**
     * The ID of the certificate. (The last part of the certificate ARN contains the certificate
     * ID.)
     */
    certificateId: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
    body: RejectCertificateTransferRequest;
  };

  export const rejectCertificateTransferRequestParamsSchema: Schema<RejectCertificateTransferRequestParams> =
    s.lazySchema(() =>
      s.object<RejectCertificateTransferRequestParams>({
        certificateId: s.string().check(s.minLength(64), s.maxLength(64), s.pattern("(0x)?[a-fA-F0-9]+")),
        xAmzContentSha256: s.optional(s.string()),
        xAmzDate: s.optional(s.string()),
        xAmzAlgorithm: s.optional(s.string()),
        xAmzCredential: s.optional(s.string()),
        xAmzSecurityToken: s.optional(s.string()),
        xAmzSignature: s.optional(s.string()),
        xAmzSignedHeaders: s.optional(s.string()),
        body: rejectCertificateTransferRequestSchema,
      }),
    );

  export class RejectCertificateTransferError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Declared<"error484", unknown>
      | Declared<"error485", unknown>
      | Declared<"error486", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<RejectCertificateTransferError> = [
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
