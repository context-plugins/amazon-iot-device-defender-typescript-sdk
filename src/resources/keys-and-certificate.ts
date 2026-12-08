import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  createKeysAndCertificateResponseInternalSchema,
  type CreateKeysAndCertificateResponse,
} from "../models/create-keys-and-certificate-response.js";
import type { Servers } from "../servers.js";

export class KeysAndCertificate {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Amazon IoT Device Defender Create Keys and Certificate
   *
   * @remarks
   * Creates a 2048-bit RSA key pair and issues an X.509 certificate using the issued public key.
   * You can also call CreateKeysAndCertificate over MQTT from a device, for more information, see
   * Provisioning MQTT API.
   *
   * Note This is the only time IoT issues the private key for this certificate, so it is important
   * to keep it in a secure location.
   *
   * Requires permission to access the CreateKeysAndCertificate action.
   *
   * @returns Success
   *
   * @throws {@link KeysAndCertificate.CreateKeysAndCertificateError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createKeysAndCertificate(
    request: KeysAndCertificate.CreateKeysAndCertificateRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateKeysAndCertificateResponse, KeysAndCertificate.CreateKeysAndCertificateError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/keys-and-certificate"),
        auth: this.#auth.hmac,
        pathParams: [],
        query: [{ name: "setAsActive", value: request.setAsActive, schema: s.optional(s.boolean()) }],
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
        success: { kind: "json", schema: createKeysAndCertificateResponseInternalSchema },
        errorFactory: KeysAndCertificate.CreateKeysAndCertificateError,
      },
      options,
    );
  }
}

export namespace KeysAndCertificate {
  export type CreateKeysAndCertificateRequest = {
    /** Specifies whether the certificate is active. */
    setAsActive?: boolean;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export class CreateKeysAndCertificateError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Declared<"error484", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateKeysAndCertificateError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
      { on: 484, kind: "error484", decode: { kind: "json", schema: s.unknown() } },
    ];
  }
}
