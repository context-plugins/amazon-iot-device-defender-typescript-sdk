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
  createSecurityProfileResponseInternalSchema,
  type CreateSecurityProfileResponse,
} from "../models/create-security-profile-response.js";
import {
  describeSecurityProfileResponseInternalSchema,
  type DescribeSecurityProfileResponse,
} from "../models/describe-security-profile-response.js";
import {
  listSecurityProfilesResponseInternalSchema,
  type ListSecurityProfilesResponse,
} from "../models/list-security-profiles-response.js";
import {
  listTargetsForSecurityProfileResponseSchema,
  type ListTargetsForSecurityProfileResponse,
} from "../models/list-targets-for-security-profile-response.js";
import {
  securityProfilesRequestUpdateSecurityProfileInternalSchema,
  securityProfilesRequestUpdateSecurityProfileSchema,
  type SecurityProfilesRequestUpdateSecurityProfile,
} from "../models/security-profiles-request-update-security-profile.js";
import {
  securityProfilesRequestInternalSchema,
  securityProfilesRequestSchema,
  type SecurityProfilesRequest,
} from "../models/security-profiles-request.js";
import {
  updateSecurityProfileResponseInternalSchema,
  type UpdateSecurityProfileResponse,
} from "../models/update-security-profile-response.js";
import type { Servers } from "../servers.js";

export class SecurityProfiles {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Amazon IoT Device Defender Attach Security Profile
   *
   * @remarks
   * Associates a Device Defender security profile with a thing group or this account. Each thing
   * group or account can have up to five security profiles associated with it.
   *
   * Requires permission to access the AttachSecurityProfile action.
   *
   * @returns Success
   *
   * @throws {@link SecurityProfiles.AttachSecurityProfileError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  attachSecurityProfile(
    request: SecurityProfiles.AttachSecurityProfileRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, SecurityProfiles.AttachSecurityProfileError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default(
          "/security-profiles/{securityProfileName}/targets#securityProfileTargetArn",
        ),
        auth: this.#auth.hmac,
        pathParams: [{ name: "securityProfileName", value: request.securityProfileName, schema: s.string() }],
        query: [
          { name: "securityProfileTargetArn", value: request.securityProfileTargetArn, schema: s.string() },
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
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: SecurityProfiles.AttachSecurityProfileError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Create Security Profile
   *
   * @remarks
   * Creates a Device Defender security profile.
   *
   * Requires permission to access the CreateSecurityProfile action.
   *
   * @returns Success
   *
   * @throws {@link SecurityProfiles.CreateSecurityProfileError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createSecurityProfile(
    request: SecurityProfiles.CreateSecurityProfileRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateSecurityProfileResponse, SecurityProfiles.CreateSecurityProfileError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/security-profiles/{securityProfileName}"),
        auth: this.#auth.hmac,
        pathParams: [{ name: "securityProfileName", value: request.securityProfileName, schema: s.string() }],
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
        body: { kind: "json", value: request.body, schema: securityProfilesRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: createSecurityProfileResponseInternalSchema },
        errorFactory: SecurityProfiles.CreateSecurityProfileError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Delete Security Profile
   *
   * @remarks
   * Deletes a Device Defender security profile.
   *
   * Requires permission to access the DeleteSecurityProfile action.
   *
   * @returns Success
   *
   * @throws {@link SecurityProfiles.DeleteSecurityProfileError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteSecurityProfile(
    request: SecurityProfiles.DeleteSecurityProfileRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, SecurityProfiles.DeleteSecurityProfileError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/security-profiles/{securityProfileName}"),
        auth: this.#auth.hmac,
        pathParams: [{ name: "securityProfileName", value: request.securityProfileName, schema: s.string() }],
        query: [{ name: "expectedVersion", value: request.expectedVersion, schema: s.optional(s.int()) }],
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
        errorFactory: SecurityProfiles.DeleteSecurityProfileError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Describe Security Profile
   *
   * @remarks
   * Gets information about a Device Defender security profile.
   *
   * Requires permission to access the DescribeSecurityProfile action.
   *
   * @returns Success
   *
   * @throws {@link SecurityProfiles.DescribeSecurityProfileError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeSecurityProfile(
    request: SecurityProfiles.DescribeSecurityProfileRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeSecurityProfileResponse, SecurityProfiles.DescribeSecurityProfileError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/security-profiles/{securityProfileName}"),
        auth: this.#auth.hmac,
        pathParams: [{ name: "securityProfileName", value: request.securityProfileName, schema: s.string() }],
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
        success: { kind: "json", schema: describeSecurityProfileResponseInternalSchema },
        errorFactory: SecurityProfiles.DescribeSecurityProfileError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Detach Security Profile
   *
   * @remarks
   * Disassociates a Device Defender security profile from a thing group or from this account.
   *
   * Requires permission to access the DetachSecurityProfile action.
   *
   * @returns Success
   *
   * @throws {@link SecurityProfiles.DetachSecurityProfileError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  detachSecurityProfile(
    request: SecurityProfiles.DetachSecurityProfileRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, SecurityProfiles.DetachSecurityProfileError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default(
          "/security-profiles/{securityProfileName}/targets#securityProfileTargetArn",
        ),
        auth: this.#auth.hmac,
        pathParams: [{ name: "securityProfileName", value: request.securityProfileName, schema: s.string() }],
        query: [
          { name: "securityProfileTargetArn", value: request.securityProfileTargetArn, schema: s.string() },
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
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: SecurityProfiles.DetachSecurityProfileError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender List Security Profiles
   *
   * @remarks
   * Lists the Device Defender security profiles you've created. You can filter security profiles by
   * dimension or custom metric.
   *
   * Requires permission to access the ListSecurityProfiles action.
   *
   * dimensionName and metricName cannot be used in the same request.
   *
   * @returns Success
   *
   * @throws {@link SecurityProfiles.ListSecurityProfilesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listSecurityProfiles(
    request: SecurityProfiles.ListSecurityProfilesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListSecurityProfilesResponse, SecurityProfiles.ListSecurityProfilesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/security-profiles"),
        auth: this.#auth.hmac,
        pathParams: [],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "dimensionName", value: request.dimensionName, schema: s.optional(s.string()) },
          { name: "metricName", value: request.metricName, schema: s.optional(s.string()) },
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
        success: { kind: "json", schema: listSecurityProfilesResponseInternalSchema },
        errorFactory: SecurityProfiles.ListSecurityProfilesError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender List Targets for Security Profile
   *
   * @remarks
   * Lists the targets (thing groups) associated with a given Device Defender security profile.
   *
   * Requires permission to access the ListTargetsForSecurityProfile action.
   *
   * @returns Success
   *
   * @throws {@link SecurityProfiles.ListTargetsForSecurityProfileError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listTargetsForSecurityProfile(
    request: SecurityProfiles.ListTargetsForSecurityProfileRequest,
    options?: RequestOptions,
  ): ApiPromise<ListTargetsForSecurityProfileResponse, SecurityProfiles.ListTargetsForSecurityProfileError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/security-profiles/{securityProfileName}/targets"),
        auth: this.#auth.hmac,
        pathParams: [{ name: "securityProfileName", value: request.securityProfileName, schema: s.string() }],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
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
        success: { kind: "json", schema: listTargetsForSecurityProfileResponseSchema },
        errorFactory: SecurityProfiles.ListTargetsForSecurityProfileError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Update Security Profile
   *
   * @remarks
   * Updates a Device Defender security profile.
   *
   * Requires permission to access the UpdateSecurityProfile action.
   *
   * @returns Success
   *
   * @throws {@link SecurityProfiles.UpdateSecurityProfileError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateSecurityProfile(
    request: SecurityProfiles.UpdateSecurityProfileRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateSecurityProfileResponse, SecurityProfiles.UpdateSecurityProfileError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/security-profiles/{securityProfileName}"),
        auth: this.#auth.hmac,
        pathParams: [{ name: "securityProfileName", value: request.securityProfileName, schema: s.string() }],
        query: [{ name: "expectedVersion", value: request.expectedVersion, schema: s.optional(s.int()) }],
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
          schema: securityProfilesRequestUpdateSecurityProfileInternalSchema,
        },
      },
      {
        success: { kind: "json", schema: updateSecurityProfileResponseInternalSchema },
        errorFactory: SecurityProfiles.UpdateSecurityProfileError,
      },
      options,
    );
  }
}

export namespace SecurityProfiles {
  export type AttachSecurityProfileRequest = {
    /** The security profile that is attached. */
    securityProfileName: string;
    /** The ARN of the target (thing group) to which the security profile is attached. */
    securityProfileTargetArn: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const attachSecurityProfileRequestSchema: Schema<AttachSecurityProfileRequest> = s.lazySchema(() =>
    s.object<AttachSecurityProfileRequest>({
      securityProfileName: s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+")),
      securityProfileTargetArn: s.string(),
      xAmzContentSha256: s.optional(s.string()),
      xAmzDate: s.optional(s.string()),
      xAmzAlgorithm: s.optional(s.string()),
      xAmzCredential: s.optional(s.string()),
      xAmzSecurityToken: s.optional(s.string()),
      xAmzSignature: s.optional(s.string()),
      xAmzSignedHeaders: s.optional(s.string()),
    }),
  );

  export class AttachSecurityProfileError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Declared<"error484", unknown>
      | Declared<"error485", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<AttachSecurityProfileError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
      { on: 484, kind: "error484", decode: { kind: "json", schema: s.unknown() } },
      { on: 485, kind: "error485", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type CreateSecurityProfileRequest = {
    /** The name you are giving to the security profile. */
    securityProfileName: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
    body: SecurityProfilesRequest;
  };

  export const createSecurityProfileRequestSchema: Schema<CreateSecurityProfileRequest> = s.lazySchema(() =>
    s.object<CreateSecurityProfileRequest>({
      securityProfileName: s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+")),
      xAmzContentSha256: s.optional(s.string()),
      xAmzDate: s.optional(s.string()),
      xAmzAlgorithm: s.optional(s.string()),
      xAmzCredential: s.optional(s.string()),
      xAmzSecurityToken: s.optional(s.string()),
      xAmzSignature: s.optional(s.string()),
      xAmzSignedHeaders: s.optional(s.string()),
      body: securityProfilesRequestSchema,
    }),
  );

  export class CreateSecurityProfileError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateSecurityProfileError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type DeleteSecurityProfileRequest = {
    /** The name of the security profile to be deleted. */
    securityProfileName: string;
    /**
     * The expected version of the security profile. A new version is generated whenever the
     * security profile is updated. If you specify a value that is different from the actual
     * version, a <code>VersionConflictException</code> is thrown.
     */
    expectedVersion?: number;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const deleteSecurityProfileRequestSchema: Schema<DeleteSecurityProfileRequest> = s.lazySchema(() =>
    s.object<DeleteSecurityProfileRequest>({
      securityProfileName: s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+")),
      expectedVersion: s.optional(s.int()),
      xAmzContentSha256: s.optional(s.string()),
      xAmzDate: s.optional(s.string()),
      xAmzAlgorithm: s.optional(s.string()),
      xAmzCredential: s.optional(s.string()),
      xAmzSecurityToken: s.optional(s.string()),
      xAmzSignature: s.optional(s.string()),
      xAmzSignedHeaders: s.optional(s.string()),
    }),
  );

  export class DeleteSecurityProfileError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteSecurityProfileError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type DescribeSecurityProfileRequest = {
    /** The name of the security profile whose information you want to get. */
    securityProfileName: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const describeSecurityProfileRequestSchema: Schema<DescribeSecurityProfileRequest> = s.lazySchema(
    () =>
      s.object<DescribeSecurityProfileRequest>({
        securityProfileName: s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+")),
        xAmzContentSha256: s.optional(s.string()),
        xAmzDate: s.optional(s.string()),
        xAmzAlgorithm: s.optional(s.string()),
        xAmzCredential: s.optional(s.string()),
        xAmzSecurityToken: s.optional(s.string()),
        xAmzSignature: s.optional(s.string()),
        xAmzSignedHeaders: s.optional(s.string()),
      }),
  );

  export class DescribeSecurityProfileError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeSecurityProfileError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type DetachSecurityProfileRequest = {
    /** The security profile that is detached. */
    securityProfileName: string;
    /** The ARN of the thing group from which the security profile is detached. */
    securityProfileTargetArn: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const detachSecurityProfileRequestSchema: Schema<DetachSecurityProfileRequest> = s.lazySchema(() =>
    s.object<DetachSecurityProfileRequest>({
      securityProfileName: s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+")),
      securityProfileTargetArn: s.string(),
      xAmzContentSha256: s.optional(s.string()),
      xAmzDate: s.optional(s.string()),
      xAmzAlgorithm: s.optional(s.string()),
      xAmzCredential: s.optional(s.string()),
      xAmzSecurityToken: s.optional(s.string()),
      xAmzSignature: s.optional(s.string()),
      xAmzSignedHeaders: s.optional(s.string()),
    }),
  );

  export class DetachSecurityProfileError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<DetachSecurityProfileError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type ListSecurityProfilesRequest = {
    /** The token for the next set of results. */
    nextToken?: string;
    /** The maximum number of results to return at one time. */
    maxResults?: number;
    /**
     * A filter to limit results to the security profiles that use the defined dimension. Cannot be
     * used with <code>metricName</code>
     */
    dimensionName?: string;
    /** The name of the custom metric. Cannot be used with <code>dimensionName</code>. */
    metricName?: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const listSecurityProfilesRequestSchema: Schema<ListSecurityProfilesRequest> = s.lazySchema(() =>
    s.object<ListSecurityProfilesRequest>({
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int().check(s.gte(1), s.lte(250))),
      dimensionName: s.optional(
        s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+")),
      ),
      metricName: s.optional(
        s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+")),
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

  export class ListSecurityProfilesError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListSecurityProfilesError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type ListTargetsForSecurityProfileRequest = {
    /** The security profile. */
    securityProfileName: string;
    /** The token for the next set of results. */
    nextToken?: string;
    /** The maximum number of results to return at one time. */
    maxResults?: number;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const listTargetsForSecurityProfileRequestSchema: Schema<ListTargetsForSecurityProfileRequest> =
    s.lazySchema(() =>
      s.object<ListTargetsForSecurityProfileRequest>({
        securityProfileName: s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+")),
        nextToken: s.optional(s.string()),
        maxResults: s.optional(s.int().check(s.gte(1), s.lte(250))),
        xAmzContentSha256: s.optional(s.string()),
        xAmzDate: s.optional(s.string()),
        xAmzAlgorithm: s.optional(s.string()),
        xAmzCredential: s.optional(s.string()),
        xAmzSecurityToken: s.optional(s.string()),
        xAmzSignature: s.optional(s.string()),
        xAmzSignedHeaders: s.optional(s.string()),
      }),
    );

  export class ListTargetsForSecurityProfileError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListTargetsForSecurityProfileError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type UpdateSecurityProfileRequest = {
    /** The name of the security profile you want to update. */
    securityProfileName: string;
    /**
     * The expected version of the security profile. A new version is generated whenever the
     * security profile is updated. If you specify a value that is different from the actual
     * version, a <code>VersionConflictException</code> is thrown.
     */
    expectedVersion?: number;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
    body: SecurityProfilesRequestUpdateSecurityProfile;
  };

  export const updateSecurityProfileRequestSchema: Schema<UpdateSecurityProfileRequest> = s.lazySchema(() =>
    s.object<UpdateSecurityProfileRequest>({
      securityProfileName: s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+")),
      expectedVersion: s.optional(s.int()),
      xAmzContentSha256: s.optional(s.string()),
      xAmzDate: s.optional(s.string()),
      xAmzAlgorithm: s.optional(s.string()),
      xAmzCredential: s.optional(s.string()),
      xAmzSecurityToken: s.optional(s.string()),
      xAmzSignature: s.optional(s.string()),
      xAmzSignedHeaders: s.optional(s.string()),
      body: securityProfilesRequestUpdateSecurityProfileSchema,
    }),
  );

  export class UpdateSecurityProfileError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Declared<"error484", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateSecurityProfileError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
      { on: 484, kind: "error484", decode: { kind: "json", schema: s.unknown() } },
    ];
  }
}
