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
  transferCertificateResponseSchema,
  type TransferCertificateResponse,
} from "../models/transfer-certificate-response.js";
import {
  transferCertificateTargetAwsAccountRequestInternalSchema,
  transferCertificateTargetAwsAccountRequestSchema,
  type TransferCertificateTargetAwsAccountRequest,
} from "../models/transfer-certificate-target-aws-account-request.js";
import type { Servers } from "../servers.js";

export class TransferCertificate {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Amazon IoT Device Defender Transfer Certificate
   *
   * @remarks
   * Transfers the specified certificate to the specified Amazon Web Services account.
   *
   * Requires permission to access the TransferCertificate action.
   *
   * You can cancel the transfer until it is acknowledged by the recipient.
   *
   * No notification is sent to the transfer destination's account. It is up to the caller to notify
   * the transfer target.
   *
   * The certificate being transferred must not be in the ACTIVE state. You can use the
   * UpdateCertificate action to deactivate it.
   *
   * The certificate must not have any policies attached to it. You can use the DetachPolicy action
   * to detach them.
   *
   * @returns Success
   *
   * @throws {@link TransferCertificate.TransferCertificateError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  transferCertificate(
    request: TransferCertificate.TransferCertificateRequest,
    options?: RequestOptions,
  ): ApiPromise<TransferCertificateResponse, TransferCertificate.TransferCertificateError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/transfer-certificate/{certificateId}#targetAwsAccount"),
        auth: this.#auth.hmac,
        pathParams: [{ name: "certificateId", value: request.certificateId, schema: s.string() }],
        query: [{ name: "targetAwsAccount", value: request.targetAwsAccount, schema: s.string() }],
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
          schema: transferCertificateTargetAwsAccountRequestInternalSchema,
        },
      },
      {
        success: { kind: "json", schema: transferCertificateResponseSchema },
        errorFactory: TransferCertificate.TransferCertificateError,
      },
      options,
    );
  }
}

export namespace TransferCertificate {
  export type TransferCertificateRequest = {
    /**
     * The ID of the certificate. (The last part of the certificate ARN contains the certificate
     * ID.)
     */
    certificateId: string;
    /** The Amazon Web Services account. */
    targetAwsAccount: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
    body: TransferCertificateTargetAwsAccountRequest;
  };

  export const transferCertificateRequestSchema: Schema<TransferCertificateRequest> = s.lazySchema(() =>
    s.object<TransferCertificateRequest>({
      certificateId: s.string().check(s.minLength(64), s.maxLength(64), s.pattern("(0x)?[a-fA-F0-9]+")),
      targetAwsAccount: s.string().check(s.minLength(12), s.maxLength(12), s.pattern("[0-9]+")),
      xAmzContentSha256: s.optional(s.string()),
      xAmzDate: s.optional(s.string()),
      xAmzAlgorithm: s.optional(s.string()),
      xAmzCredential: s.optional(s.string()),
      xAmzSecurityToken: s.optional(s.string()),
      xAmzSignature: s.optional(s.string()),
      xAmzSignedHeaders: s.optional(s.string()),
      body: transferCertificateTargetAwsAccountRequestSchema,
    }),
  );

  export class TransferCertificateError extends ApiError {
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

    static readonly errors: ErrorDecoders<TransferCertificateError> = [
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
}
