import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { certificateStatusSchema, type CertificateStatus } from "../models/certificate-status.js";
import {
  certificatesRequestInternalSchema,
  type CertificatesRequest,
} from "../models/certificates-request.js";
import {
  createCertificateFromCsrResponseInternalSchema,
  type CreateCertificateFromCsrResponse,
} from "../models/create-certificate-from-csr-response.js";
import {
  describeCertificateResponseInternalSchema,
  type DescribeCertificateResponse,
} from "../models/describe-certificate-response.js";
import {
  listCertificatesResponseInternalSchema,
  type ListCertificatesResponse,
} from "../models/list-certificates-response.js";
import type { Servers } from "../servers.js";

export class Certificates {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Amazon IoT Device Defender Create Certificate from Csr
   *
   * @remarks
   * Creates an X.509 certificate using the specified certificate signing request.
   *
   * Requires permission to access the CreateCertificateFromCsr action.
   *
   * The CSR must include a public key that is either an RSA key with a length of at least 2048 bits
   * or an ECC key from NIST P-25 or NIST P-384 curves. For supported certificates, consult
   * Certificate signing algorithms supported by IoT.
   *
   * Reusing the same certificate signing request (CSR) results in a distinct certificate.
   *
   * You can create multiple certificates in a batch by creating a directory, copying multiple .csr
   * files into that directory, and then specifying that directory on the command line. The
   * following commands show how to create a batch of certificates given a batch of CSRs. In the
   * following commands, we assume that a set of CSRs are located inside of the directory
   * my-csr-directory:
   *
   * On Linux and OS X, the command is:
   *
   * $ ls my-csr-directory/ | xargs -I {} aws iot create-certificate-from-csr
   * --certificate-signing-request file://my-csr-directory/{}
   *
   * This command lists all of the CSRs in my-csr-directory and pipes each CSR file name to the aws
   * iot create-certificate-from-csr Amazon Web Services CLI command to create a certificate for the
   * corresponding CSR.
   *
   * You can also run the aws iot create-certificate-from-csr part of the command in parallel to
   * speed up the certificate creation process:
   *
   * $ ls my-csr-directory/ | xargs -P 10 -I {} aws iot create-certificate-from-csr
   * --certificate-signing-request file://my-csr-directory/{}
   *
   * On Windows PowerShell, the command to create certificates for all CSRs in my-csr-directory is:
   *
   * > ls -Name my-csr-directory | %{aws iot create-certificate-from-csr
   * --certificate-signing-request file://my-csr-directory/$_}
   *
   * On a Windows command prompt, the command to create certificates for all CSRs in
   * my-csr-directory is:
   *
   * > forfiles /p my-csr-directory /c "cmd /c aws iot create-certificate-from-csr
   * --certificate-signing-request file://@path"
   *
   * @returns Success
   *
   * @throws {@link Certificates.CreateCertificateFromCsrError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createCertificateFromCsr(
    request: Certificates.CreateCertificateFromCsrRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateCertificateFromCsrResponse, Certificates.CreateCertificateFromCsrError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/certificates"),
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
        body: { kind: "json", value: request.body, schema: certificatesRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: createCertificateFromCsrResponseInternalSchema },
        errorFactory: Certificates.CreateCertificateFromCsrError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Delete Certificate
   *
   * @remarks
   * Deletes the specified certificate.
   *
   * A certificate cannot be deleted if it has a policy or IoT thing attached to it or if its status
   * is set to ACTIVE. To delete a certificate, first use the DetachPolicy action to detach all
   * policies. Next, use the UpdateCertificate action to set the certificate to the INACTIVE status.
   *
   * Requires permission to access the DeleteCertificate action.
   *
   * @returns Success
   *
   * @throws {@link Certificates.DeleteCertificateError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteCertificate(
    request: Certificates.DeleteCertificateRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Certificates.DeleteCertificateError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/certificates/{certificateId}"),
        auth: this.#auth.hmac,
        pathParams: [{ name: "certificateId", value: request.certificateId, schema: s.string() }],
        query: [{ name: "forceDelete", value: request.forceDelete, schema: s.optional(s.boolean()) }],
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
        success: { kind: "empty" },
        errorFactory: Certificates.DeleteCertificateError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Describe Certificate
   *
   * @remarks
   * Gets information about the specified certificate.
   *
   * Requires permission to access the DescribeCertificate action.
   *
   * @returns Success
   *
   * @throws {@link Certificates.DescribeCertificateError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeCertificate(
    request: Certificates.DescribeCertificateRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeCertificateResponse, Certificates.DescribeCertificateError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/certificates/{certificateId}"),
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
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeCertificateResponseInternalSchema },
        errorFactory: Certificates.DescribeCertificateError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender List Certificates
   *
   * @remarks
   * Lists the certificates registered in your Amazon Web Services account.
   *
   * The results are paginated with a default page size of 25. You can use the returned marker to
   * retrieve additional results.
   *
   * Requires permission to access the ListCertificates action.
   *
   * @returns Success
   *
   * @throws {@link Certificates.ListCertificatesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listCertificates(
    request: Certificates.ListCertificatesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListCertificatesResponse, Certificates.ListCertificatesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/certificates"),
        auth: this.#auth.hmac,
        pathParams: [],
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
        success: { kind: "json", schema: listCertificatesResponseInternalSchema },
        errorFactory: Certificates.ListCertificatesError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Update Certificate
   *
   * @remarks
   * Updates the status of the specified certificate. This operation is idempotent.
   *
   * Requires permission to access the UpdateCertificate action.
   *
   * Certificates must be in the ACTIVE state to authenticate devices that use a certificate to
   * connect to IoT.
   *
   * Within a few minutes of updating a certificate from the ACTIVE state to any other state, IoT
   * disconnects all devices that used that certificate to connect. Devices cannot use a certificate
   * that is not in the ACTIVE state to reconnect.
   *
   * @returns Success
   *
   * @throws {@link Certificates.UpdateCertificateError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateCertificate(
    request: Certificates.UpdateCertificateRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Certificates.UpdateCertificateError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/certificates/{certificateId}#newStatus"),
        auth: this.#auth.hmac,
        pathParams: [{ name: "certificateId", value: request.certificateId, schema: s.string() }],
        query: [{ name: "newStatus", value: request.newStatus, schema: certificateStatusSchema }],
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
        success: { kind: "empty" },
        errorFactory: Certificates.UpdateCertificateError,
      },
      options,
    );
  }
}

export namespace Certificates {
  export type CreateCertificateFromCsrRequest = {
    /** Specifies whether the certificate is active. */
    setAsActive?: boolean;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
    body: CertificatesRequest;
  };

  export class CreateCertificateFromCsrError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Declared<"error484", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateCertificateFromCsrError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
      { on: 484, kind: "error484", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type DeleteCertificateRequest = {
    /**
     * The ID of the certificate. (The last part of the certificate ARN contains the certificate
     * ID.)
     */
    certificateId: string;
    /**
     * Forces the deletion of a certificate if it is inactive and is not attached to an IoT thing.
     */
    forceDelete?: boolean;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const deleteCertificateRequestSchema: Schema<DeleteCertificateRequest> = s.lazySchema(() =>
    s.object<DeleteCertificateRequest>({
      certificateId: s.string().check(s.minLength(64), s.maxLength(64), s.pattern("(0x)?[a-fA-F0-9]+")),
      forceDelete: s.optional(s.boolean()),
      xAmzContentSha256: s.optional(s.string()),
      xAmzDate: s.optional(s.string()),
      xAmzAlgorithm: s.optional(s.string()),
      xAmzCredential: s.optional(s.string()),
      xAmzSecurityToken: s.optional(s.string()),
      xAmzSignature: s.optional(s.string()),
      xAmzSignedHeaders: s.optional(s.string()),
    }),
  );

  export class DeleteCertificateError extends ApiError {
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

    static readonly errors: ErrorDecoders<DeleteCertificateError> = [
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

  export type DescribeCertificateRequest = {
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
  };

  export const describeCertificateRequestSchema: Schema<DescribeCertificateRequest> = s.lazySchema(() =>
    s.object<DescribeCertificateRequest>({
      certificateId: s.string().check(s.minLength(64), s.maxLength(64), s.pattern("(0x)?[a-fA-F0-9]+")),
      xAmzContentSha256: s.optional(s.string()),
      xAmzDate: s.optional(s.string()),
      xAmzAlgorithm: s.optional(s.string()),
      xAmzCredential: s.optional(s.string()),
      xAmzSecurityToken: s.optional(s.string()),
      xAmzSignature: s.optional(s.string()),
      xAmzSignedHeaders: s.optional(s.string()),
    }),
  );

  export class DescribeCertificateError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Declared<"error484", unknown>
      | Declared<"error485", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeCertificateError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
      { on: 484, kind: "error484", decode: { kind: "json", schema: s.unknown() } },
      { on: 485, kind: "error485", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type ListCertificatesRequest = {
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

  export const listCertificatesRequestSchema: Schema<ListCertificatesRequest> = s.lazySchema(() =>
    s.object<ListCertificatesRequest>({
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

  export class ListCertificatesError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Declared<"error484", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListCertificatesError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
      { on: 484, kind: "error484", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type UpdateCertificateRequest = {
    /**
     * The ID of the certificate. (The last part of the certificate ARN contains the certificate
     * ID.)
     */
    certificateId: string;
    /**
     * <p>The new status.</p> <p> <b>Note:</b> Setting the status to PENDING_TRANSFER or
     * PENDING_ACTIVATION will result in an exception being thrown. PENDING_TRANSFER and
     * PENDING_ACTIVATION are statuses used internally by IoT. They are not intended for developer
     * use.</p> <p> <b>Note:</b> The status value REGISTER_INACTIVE is deprecated and should not be
     * used.</p>
     */
    newStatus: CertificateStatus;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const updateCertificateRequestSchema: Schema<UpdateCertificateRequest> = s.lazySchema(() =>
    s.object<UpdateCertificateRequest>({
      certificateId: s.string().check(s.minLength(64), s.maxLength(64), s.pattern("(0x)?[a-fA-F0-9]+")),
      newStatus: certificateStatusSchema,
      xAmzContentSha256: s.optional(s.string()),
      xAmzDate: s.optional(s.string()),
      xAmzAlgorithm: s.optional(s.string()),
      xAmzCredential: s.optional(s.string()),
      xAmzSecurityToken: s.optional(s.string()),
      xAmzSignature: s.optional(s.string()),
      xAmzSignedHeaders: s.optional(s.string()),
    }),
  );

  export class UpdateCertificateError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Declared<"error484", unknown>
      | Declared<"error485", unknown>
      | Declared<"error486", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateCertificateError> = [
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
