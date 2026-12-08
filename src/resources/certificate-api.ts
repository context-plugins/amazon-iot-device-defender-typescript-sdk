import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  certificateRegisterNoCaRequestInternalSchema,
  type CertificateRegisterNoCaRequest,
} from "../models/certificate-register-no-ca-request.js";
import {
  certificateRegisterRequestInternalSchema,
  type CertificateRegisterRequest,
} from "../models/certificate-register-request.js";
import {
  registerCertificateResponseInternalSchema,
  type RegisterCertificateResponse,
} from "../models/register-certificate-response.js";
import {
  registerCertificateWithoutCaResponseInternalSchema,
  type RegisterCertificateWithoutCaResponse,
} from "../models/register-certificate-without-ca-response.js";
import type { Servers } from "../servers.js";

export class CertificateApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Amazon IoT Device Defender Register Certificate
   *
   * @remarks
   * Registers a device certificate with IoT in the same certificate mode as the signing CA. If you
   * have more than one CA certificate that has the same subject field, you must specify the CA
   * certificate that was used to sign the device certificate being registered.
   *
   * Requires permission to access the RegisterCertificate action.
   *
   * @returns Success
   *
   * @throws {@link CertificateApi.RegisterCertificateError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  registerCertificate(
    request: CertificateApi.RegisterCertificateRequest,
    options?: RequestOptions,
  ): ApiPromise<RegisterCertificateResponse, CertificateApi.RegisterCertificateError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/certificate/register"),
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
        body: { kind: "json", value: request.body, schema: certificateRegisterRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: registerCertificateResponseInternalSchema },
        errorFactory: CertificateApi.RegisterCertificateError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Register Certificate Without C a
   *
   * @remarks
   * Register a certificate that does not have a certificate authority (CA). For supported
   * certificates, consult Certificate signing algorithms supported by IoT.
   *
   * @returns Success
   *
   * @throws {@link CertificateApi.RegisterCertificateWithoutCaError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  registerCertificateWithoutCa(
    request: CertificateApi.RegisterCertificateWithoutCaRequest,
    options?: RequestOptions,
  ): ApiPromise<RegisterCertificateWithoutCaResponse, CertificateApi.RegisterCertificateWithoutCaError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/certificate/register-no-ca"),
        auth: this.#auth.hmac,
        pathParams: [],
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
        body: { kind: "json", value: request.body, schema: certificateRegisterNoCaRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: registerCertificateWithoutCaResponseInternalSchema },
        errorFactory: CertificateApi.RegisterCertificateWithoutCaError,
      },
      options,
    );
  }
}

export namespace CertificateApi {
  export type RegisterCertificateRequest = {
    /**
     * <p>A boolean value that specifies if the certificate is set to active.</p> <p>Valid values:
     * <code>ACTIVE | INACTIVE</code> </p>
     */
    setAsActive?: boolean;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
    body: CertificateRegisterRequest;
  };

  export class RegisterCertificateError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Declared<"error484", unknown>
      | Declared<"error485", unknown>
      | Declared<"error486", unknown>
      | Declared<"error487", unknown>
      | Declared<"error488", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<RegisterCertificateError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
      { on: 484, kind: "error484", decode: { kind: "json", schema: s.unknown() } },
      { on: 485, kind: "error485", decode: { kind: "json", schema: s.unknown() } },
      { on: 486, kind: "error486", decode: { kind: "json", schema: s.unknown() } },
      { on: 487, kind: "error487", decode: { kind: "json", schema: s.unknown() } },
      { on: 488, kind: "error488", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type RegisterCertificateWithoutCaRequest = {
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
    body: CertificateRegisterNoCaRequest;
  };

  export class RegisterCertificateWithoutCaError extends ApiError {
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

    static readonly errors: ErrorDecoders<RegisterCertificateWithoutCaError> = [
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
