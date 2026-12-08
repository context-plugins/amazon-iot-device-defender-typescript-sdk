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
  autoRegistrationStatusSchema,
  type AutoRegistrationStatus,
} from "../models/auto-registration-status.js";
import { caCertificateStatusSchema, type CaCertificateStatus } from "../models/ca-certificate-status.js";
import {
  cacertificateRequestRegisterCaCertificateInternalSchema,
  type CacertificateRequestRegisterCaCertificate,
} from "../models/cacertificate-request-register-ca-certificate.js";
import {
  cacertificateRequestInternalSchema,
  cacertificateRequestSchema,
  type CacertificateRequest,
} from "../models/cacertificate-request.js";
import {
  describeCaCertificateResponseInternalSchema,
  type DescribeCaCertificateResponse,
} from "../models/describe-ca-certificate-response.js";
import {
  registerCaCertificateResponseInternalSchema,
  type RegisterCaCertificateResponse,
} from "../models/register-ca-certificate-response.js";
import type { Servers } from "../servers.js";

export class CacertificateApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Amazon IoT Device Defender Delete C a Certificate
   *
   * @remarks
   * Deletes a registered CA certificate.
   *
   * Requires permission to access the DeleteCACertificate action.
   *
   * @returns Success
   *
   * @throws {@link CacertificateApi.DeleteCaCertificateError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteCaCertificate(
    request: CacertificateApi.DeleteCaCertificateRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, CacertificateApi.DeleteCaCertificateError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/cacertificate/{caCertificateId}"),
        auth: this.#auth.hmac,
        pathParams: [{ name: "caCertificateId", value: request.caCertificateId, schema: s.string() }],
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
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: CacertificateApi.DeleteCaCertificateError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Describe C a Certificate
   *
   * @remarks
   * Describes a registered CA certificate.
   *
   * Requires permission to access the DescribeCACertificate action.
   *
   * @returns Success
   *
   * @throws {@link CacertificateApi.DescribeCaCertificateError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeCaCertificate(
    request: CacertificateApi.DescribeCaCertificateRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeCaCertificateResponse, CacertificateApi.DescribeCaCertificateError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/cacertificate/{caCertificateId}"),
        auth: this.#auth.hmac,
        pathParams: [{ name: "caCertificateId", value: request.caCertificateId, schema: s.string() }],
        query: [],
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
        success: { kind: "json", schema: describeCaCertificateResponseInternalSchema },
        errorFactory: CacertificateApi.DescribeCaCertificateError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Register C a Certificate
   *
   * @remarks
   * Registers a CA certificate with Amazon Web Services IoT Core. There is no limit to the number
   * of CA certificates you can register in your Amazon Web Services account. You can register up to
   * 10 CA certificates with the same CA subject field per Amazon Web Services account.
   *
   * Requires permission to access the RegisterCACertificate action.
   *
   * @returns Success
   *
   * @throws {@link CacertificateApi.RegisterCaCertificateError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  registerCaCertificate(
    request: CacertificateApi.RegisterCaCertificateRequest,
    options?: RequestOptions,
  ): ApiPromise<RegisterCaCertificateResponse, CacertificateApi.RegisterCaCertificateError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/cacertificate"),
        auth: this.#auth.hmac,
        pathParams: [],
        query: [
          { name: "setAsActive", value: request.setAsActive, schema: s.optional(s.boolean()) },
          {
            name: "allowAutoRegistration",
            value: request.allowAutoRegistration,
            schema: s.optional(s.boolean()),
          },
        ],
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
          schema: cacertificateRequestRegisterCaCertificateInternalSchema,
        },
      },
      {
        success: { kind: "json", schema: registerCaCertificateResponseInternalSchema },
        errorFactory: CacertificateApi.RegisterCaCertificateError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Update C a Certificate
   *
   * @remarks
   * Updates a registered CA certificate.
   *
   * Requires permission to access the UpdateCACertificate action.
   *
   * @returns Success
   *
   * @throws {@link CacertificateApi.UpdateCaCertificateError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateCaCertificate(
    request: CacertificateApi.UpdateCaCertificateRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, CacertificateApi.UpdateCaCertificateError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/cacertificate/{caCertificateId}"),
        auth: this.#auth.hmac,
        pathParams: [{ name: "caCertificateId", value: request.caCertificateId, schema: s.string() }],
        query: [
          {
            name: "newStatus",
            value: request.newStatus,
            schema: s.optional(s.lazy(() => caCertificateStatusSchema)),
          },
          {
            name: "newAutoRegistrationStatus",
            value: request.newAutoRegistrationStatus,
            schema: s.optional(s.lazy(() => autoRegistrationStatusSchema)),
          },
        ],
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
        body: { kind: "json", value: request.body, schema: cacertificateRequestInternalSchema },
      },
      {
        success: { kind: "empty" },
        errorFactory: CacertificateApi.UpdateCaCertificateError,
      },
      options,
    );
  }
}

export namespace CacertificateApi {
  export type DeleteCaCertificateRequest = {
    /**
     * The ID of the certificate to delete. (The last part of the certificate ARN contains the
     * certificate ID.)
     */
    caCertificateId: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const deleteCaCertificateRequestSchema: Schema<DeleteCaCertificateRequest> = s.lazySchema(() =>
    s.object<DeleteCaCertificateRequest>({
      caCertificateId: s.string().check(s.minLength(64), s.maxLength(64), s.pattern("(0x)?[a-fA-F0-9]+")),
      xAmzContentSha256: s.optional(s.string()),
      xAmzDate: s.optional(s.string()),
      xAmzAlgorithm: s.optional(s.string()),
      xAmzCredential: s.optional(s.string()),
      xAmzSecurityToken: s.optional(s.string()),
      xAmzSignature: s.optional(s.string()),
      xAmzSignedHeaders: s.optional(s.string()),
    }),
  );

  export class DeleteCaCertificateError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Declared<"error484", unknown>
      | Declared<"error485", unknown>
      | Declared<"error486", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteCaCertificateError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
      { on: 484, kind: "error484", decode: { kind: "json", schema: s.unknown() } },
      { on: 485, kind: "error485", decode: { kind: "json", schema: s.unknown() } },
      { on: 486, kind: "error486", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type DescribeCaCertificateRequest = {
    /** The CA certificate identifier. */
    caCertificateId: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const describeCaCertificateRequestSchema: Schema<DescribeCaCertificateRequest> = s.lazySchema(() =>
    s.object<DescribeCaCertificateRequest>({
      caCertificateId: s.string().check(s.minLength(64), s.maxLength(64), s.pattern("(0x)?[a-fA-F0-9]+")),
      xAmzContentSha256: s.optional(s.string()),
      xAmzDate: s.optional(s.string()),
      xAmzAlgorithm: s.optional(s.string()),
      xAmzCredential: s.optional(s.string()),
      xAmzSecurityToken: s.optional(s.string()),
      xAmzSignature: s.optional(s.string()),
      xAmzSignedHeaders: s.optional(s.string()),
    }),
  );

  export class DescribeCaCertificateError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Declared<"error484", unknown>
      | Declared<"error485", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeCaCertificateError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
      { on: 484, kind: "error484", decode: { kind: "json", schema: s.unknown() } },
      { on: 485, kind: "error485", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type RegisterCaCertificateRequest = {
    /**
     * <p>A boolean value that specifies if the CA certificate is set to active.</p> <p>Valid
     * values: <code>ACTIVE | INACTIVE</code> </p>
     */
    setAsActive?: boolean;
    /** Allows this CA certificate to be used for auto registration of device certificates. */
    allowAutoRegistration?: boolean;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
    body: CacertificateRequestRegisterCaCertificate;
  };

  export class RegisterCaCertificateError extends ApiError {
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
      | Declared<"error489", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<RegisterCaCertificateError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
      { on: 484, kind: "error484", decode: { kind: "json", schema: s.unknown() } },
      { on: 485, kind: "error485", decode: { kind: "json", schema: s.unknown() } },
      { on: 486, kind: "error486", decode: { kind: "json", schema: s.unknown() } },
      { on: 487, kind: "error487", decode: { kind: "json", schema: s.unknown() } },
      { on: 488, kind: "error488", decode: { kind: "json", schema: s.unknown() } },
      { on: 489, kind: "error489", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type UpdateCaCertificateRequest = {
    /** The CA certificate identifier. */
    caCertificateId: string;
    /**
     * <p>The updated status of the CA certificate.</p> <p> <b>Note:</b> The status value
     * REGISTER_INACTIVE is deprecated and should not be used.</p>
     */
    newStatus?: CaCertificateStatus;
    /** The new value for the auto registration status. Valid values are: "ENABLE" or "DISABLE". */
    newAutoRegistrationStatus?: AutoRegistrationStatus;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
    body: CacertificateRequest;
  };

  export const updateCaCertificateRequestSchema: Schema<UpdateCaCertificateRequest> = s.lazySchema(() =>
    s.object<UpdateCaCertificateRequest>({
      caCertificateId: s.string().check(s.minLength(64), s.maxLength(64), s.pattern("(0x)?[a-fA-F0-9]+")),
      newStatus: s.optional(s.lazy(() => caCertificateStatusSchema)),
      newAutoRegistrationStatus: s.optional(s.lazy(() => autoRegistrationStatusSchema)),
      xAmzContentSha256: s.optional(s.string()),
      xAmzDate: s.optional(s.string()),
      xAmzAlgorithm: s.optional(s.string()),
      xAmzCredential: s.optional(s.string()),
      xAmzSecurityToken: s.optional(s.string()),
      xAmzSignature: s.optional(s.string()),
      xAmzSignedHeaders: s.optional(s.string()),
      body: cacertificateRequestSchema,
    }),
  );

  export class UpdateCaCertificateError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Declared<"error484", unknown>
      | Declared<"error485", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateCaCertificateError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
      { on: 484, kind: "error484", decode: { kind: "json", schema: s.unknown() } },
      { on: 485, kind: "error485", decode: { kind: "json", schema: s.unknown() } },
    ];
  }
}
