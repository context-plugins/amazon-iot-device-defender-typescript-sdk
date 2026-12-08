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
  createProvisioningClaimResponseInternalSchema,
  type CreateProvisioningClaimResponse,
} from "../models/create-provisioning-claim-response.js";
import {
  createProvisioningTemplateResponseInternalSchema,
  type CreateProvisioningTemplateResponse,
} from "../models/create-provisioning-template-response.js";
import {
  createProvisioningTemplateVersionResponseInternalSchema,
  type CreateProvisioningTemplateVersionResponse,
} from "../models/create-provisioning-template-version-response.js";
import {
  describeProvisioningTemplateResponseInternalSchema,
  type DescribeProvisioningTemplateResponse,
} from "../models/describe-provisioning-template-response.js";
import {
  describeProvisioningTemplateVersionResponseInternalSchema,
  type DescribeProvisioningTemplateVersionResponse,
} from "../models/describe-provisioning-template-version-response.js";
import {
  listProvisioningTemplateVersionsResponseSchema,
  type ListProvisioningTemplateVersionsResponse,
} from "../models/list-provisioning-template-versions-response.js";
import {
  listProvisioningTemplatesResponseInternalSchema,
  type ListProvisioningTemplatesResponse,
} from "../models/list-provisioning-templates-response.js";
import {
  provisioningTemplatesRequestUpdateProvisioningTemplateInternalSchema,
  provisioningTemplatesRequestUpdateProvisioningTemplateSchema,
  type ProvisioningTemplatesRequestUpdateProvisioningTemplate,
} from "../models/provisioning-templates-request-update-provisioning-template.js";
import {
  provisioningTemplatesRequestInternalSchema,
  type ProvisioningTemplatesRequest,
} from "../models/provisioning-templates-request.js";
import {
  provisioningTemplatesVersionsRequestInternalSchema,
  provisioningTemplatesVersionsRequestSchema,
  type ProvisioningTemplatesVersionsRequest,
} from "../models/provisioning-templates-versions-request.js";
import type { Servers } from "../servers.js";

export class ProvisioningTemplates {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Amazon IoT Device Defender Create Provisioning Claim
   *
   * @remarks
   * Creates a provisioning claim.
   *
   * Requires permission to access the CreateProvisioningClaim action.
   *
   * @returns Success
   *
   * @throws {@link ProvisioningTemplates.CreateProvisioningClaimError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createProvisioningClaim(
    request: ProvisioningTemplates.CreateProvisioningClaimRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateProvisioningClaimResponse, ProvisioningTemplates.CreateProvisioningClaimError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/provisioning-templates/{templateName}/provisioning-claim"),
        auth: this.#auth.hmac,
        pathParams: [{ name: "templateName", value: request.templateName, schema: s.string() }],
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
        success: { kind: "json", schema: createProvisioningClaimResponseInternalSchema },
        errorFactory: ProvisioningTemplates.CreateProvisioningClaimError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Create Provisioning Template
   *
   * @remarks
   * Creates a provisioning template.
   *
   * Requires permission to access the CreateProvisioningTemplate action.
   *
   * @returns Success
   *
   * @throws {@link ProvisioningTemplates.CreateProvisioningTemplateError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createProvisioningTemplate(
    request: ProvisioningTemplates.CreateProvisioningTemplateRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateProvisioningTemplateResponse, ProvisioningTemplates.CreateProvisioningTemplateError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/provisioning-templates"),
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
        body: { kind: "json", value: request.body, schema: provisioningTemplatesRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: createProvisioningTemplateResponseInternalSchema },
        errorFactory: ProvisioningTemplates.CreateProvisioningTemplateError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Create Provisioning Template Version
   *
   * @remarks
   * Creates a new version of a provisioning template.
   *
   * Requires permission to access the CreateProvisioningTemplateVersion action.
   *
   * @returns Success
   *
   * @throws {@link ProvisioningTemplates.CreateProvisioningTemplateVersionError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createProvisioningTemplateVersion(
    request: ProvisioningTemplates.CreateProvisioningTemplateVersionRequest,
    options?: RequestOptions,
  ): ApiPromise<
    CreateProvisioningTemplateVersionResponse,
    ProvisioningTemplates.CreateProvisioningTemplateVersionError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/provisioning-templates/{templateName}/versions"),
        auth: this.#auth.hmac,
        pathParams: [{ name: "templateName", value: request.templateName, schema: s.string() }],
        query: [{ name: "setAsDefault", value: request.setAsDefault, schema: s.optional(s.boolean()) }],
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
          schema: provisioningTemplatesVersionsRequestInternalSchema,
        },
      },
      {
        success: { kind: "json", schema: createProvisioningTemplateVersionResponseInternalSchema },
        errorFactory: ProvisioningTemplates.CreateProvisioningTemplateVersionError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Delete Provisioning Template
   *
   * @remarks
   * Deletes a provisioning template.
   *
   * Requires permission to access the DeleteProvisioningTemplate action.
   *
   * @returns Success
   *
   * @throws {@link ProvisioningTemplates.DeleteProvisioningTemplateError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteProvisioningTemplate(
    request: ProvisioningTemplates.DeleteProvisioningTemplateRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ProvisioningTemplates.DeleteProvisioningTemplateError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/provisioning-templates/{templateName}"),
        auth: this.#auth.hmac,
        pathParams: [{ name: "templateName", value: request.templateName, schema: s.string() }],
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
        errorFactory: ProvisioningTemplates.DeleteProvisioningTemplateError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Delete Provisioning Template Version
   *
   * @remarks
   * Deletes a provisioning template version.
   *
   * Requires permission to access the DeleteProvisioningTemplateVersion action.
   *
   * @returns Success
   *
   * @throws {@link ProvisioningTemplates.DeleteProvisioningTemplateVersionError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteProvisioningTemplateVersion(
    request: ProvisioningTemplates.DeleteProvisioningTemplateVersionRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ProvisioningTemplates.DeleteProvisioningTemplateVersionError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/provisioning-templates/{templateName}/versions/{versionId}"),
        auth: this.#auth.hmac,
        pathParams: [
          { name: "templateName", value: request.templateName, schema: s.string() },
          { name: "versionId", value: request.versionId, schema: s.int() },
        ],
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
        errorFactory: ProvisioningTemplates.DeleteProvisioningTemplateVersionError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Describe Provisioning Template
   *
   * @remarks
   * Returns information about a provisioning template.
   *
   * Requires permission to access the DescribeProvisioningTemplate action.
   *
   * @returns Success
   *
   * @throws {@link ProvisioningTemplates.DescribeProvisioningTemplateError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeProvisioningTemplate(
    request: ProvisioningTemplates.DescribeProvisioningTemplateRequest,
    options?: RequestOptions,
  ): ApiPromise<
    DescribeProvisioningTemplateResponse,
    ProvisioningTemplates.DescribeProvisioningTemplateError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/provisioning-templates/{templateName}"),
        auth: this.#auth.hmac,
        pathParams: [{ name: "templateName", value: request.templateName, schema: s.string() }],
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
        success: { kind: "json", schema: describeProvisioningTemplateResponseInternalSchema },
        errorFactory: ProvisioningTemplates.DescribeProvisioningTemplateError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Describe Provisioning Template Version
   *
   * @remarks
   * Returns information about a provisioning template version.
   *
   * Requires permission to access the DescribeProvisioningTemplateVersion action.
   *
   * @returns Success
   *
   * @throws {@link ProvisioningTemplates.DescribeProvisioningTemplateVersionError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeProvisioningTemplateVersion(
    request: ProvisioningTemplates.DescribeProvisioningTemplateVersionRequest,
    options?: RequestOptions,
  ): ApiPromise<
    DescribeProvisioningTemplateVersionResponse,
    ProvisioningTemplates.DescribeProvisioningTemplateVersionError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/provisioning-templates/{templateName}/versions/{versionId}"),
        auth: this.#auth.hmac,
        pathParams: [
          { name: "templateName", value: request.templateName, schema: s.string() },
          { name: "versionId", value: request.versionId, schema: s.int() },
        ],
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
        success: { kind: "json", schema: describeProvisioningTemplateVersionResponseInternalSchema },
        errorFactory: ProvisioningTemplates.DescribeProvisioningTemplateVersionError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender List Provisioning Template Versions
   *
   * @remarks
   * A list of provisioning template versions.
   *
   * Requires permission to access the ListProvisioningTemplateVersions action.
   *
   * @returns Success
   *
   * @throws {@link ProvisioningTemplates.ListProvisioningTemplateVersionsError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listProvisioningTemplateVersions(
    request: ProvisioningTemplates.ListProvisioningTemplateVersionsRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ListProvisioningTemplateVersionsResponse,
    ProvisioningTemplates.ListProvisioningTemplateVersionsError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/provisioning-templates/{templateName}/versions"),
        auth: this.#auth.hmac,
        pathParams: [{ name: "templateName", value: request.templateName, schema: s.string() }],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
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
        success: { kind: "json", schema: listProvisioningTemplateVersionsResponseSchema },
        errorFactory: ProvisioningTemplates.ListProvisioningTemplateVersionsError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender List Provisioning Templates
   *
   * @remarks
   * Lists the provisioning templates in your Amazon Web Services account.
   *
   * Requires permission to access the ListProvisioningTemplates action.
   *
   * @returns Success
   *
   * @throws {@link ProvisioningTemplates.ListProvisioningTemplatesError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listProvisioningTemplates(
    request: ProvisioningTemplates.ListProvisioningTemplatesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListProvisioningTemplatesResponse, ProvisioningTemplates.ListProvisioningTemplatesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/provisioning-templates"),
        auth: this.#auth.hmac,
        pathParams: [],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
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
        success: { kind: "json", schema: listProvisioningTemplatesResponseInternalSchema },
        errorFactory: ProvisioningTemplates.ListProvisioningTemplatesError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Update Provisioning Template
   *
   * @remarks
   * Updates a provisioning template.
   *
   * Requires permission to access the UpdateProvisioningTemplate action.
   *
   * @returns Success
   *
   * @throws {@link ProvisioningTemplates.UpdateProvisioningTemplateError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateProvisioningTemplate(
    request: ProvisioningTemplates.UpdateProvisioningTemplateRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ProvisioningTemplates.UpdateProvisioningTemplateError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/provisioning-templates/{templateName}"),
        auth: this.#auth.hmac,
        pathParams: [{ name: "templateName", value: request.templateName, schema: s.string() }],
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
        body: {
          kind: "json",
          value: request.body,
          schema: provisioningTemplatesRequestUpdateProvisioningTemplateInternalSchema,
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: ProvisioningTemplates.UpdateProvisioningTemplateError,
      },
      options,
    );
  }
}

export namespace ProvisioningTemplates {
  export type CreateProvisioningClaimRequest = {
    /** The name of the provisioning template to use. */
    templateName: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const createProvisioningClaimRequestSchema: Schema<CreateProvisioningClaimRequest> = s.lazySchema(
    () =>
      s.object<CreateProvisioningClaimRequest>({
        templateName: s.string().check(s.minLength(1), s.maxLength(36), s.pattern("^[0-9A-Za-z_-]+$")),
        xAmzContentSha256: s.optional(s.string()),
        xAmzDate: s.optional(s.string()),
        xAmzAlgorithm: s.optional(s.string()),
        xAmzCredential: s.optional(s.string()),
        xAmzSecurityToken: s.optional(s.string()),
        xAmzSignature: s.optional(s.string()),
        xAmzSignedHeaders: s.optional(s.string()),
      }),
  );

  export class CreateProvisioningClaimError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Declared<"error484", unknown>
      | Declared<"error485", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateProvisioningClaimError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
      { on: 484, kind: "error484", decode: { kind: "json", schema: s.unknown() } },
      { on: 485, kind: "error485", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type CreateProvisioningTemplateRequest = {
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
    body: ProvisioningTemplatesRequest;
  };

  export class CreateProvisioningTemplateError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Declared<"error484", unknown>
      | Declared<"error485", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateProvisioningTemplateError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
      { on: 484, kind: "error484", decode: { kind: "json", schema: s.unknown() } },
      { on: 485, kind: "error485", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type CreateProvisioningTemplateVersionRequest = {
    /** The name of the provisioning template. */
    templateName: string;
    /** Sets a fleet provision template version as the default version. */
    setAsDefault?: boolean;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
    body: ProvisioningTemplatesVersionsRequest;
  };

  export const createProvisioningTemplateVersionRequestSchema: Schema<CreateProvisioningTemplateVersionRequest> =
    s.lazySchema(() =>
      s.object<CreateProvisioningTemplateVersionRequest>({
        templateName: s.string().check(s.minLength(1), s.maxLength(36), s.pattern("^[0-9A-Za-z_-]+$")),
        setAsDefault: s.optional(s.boolean()),
        xAmzContentSha256: s.optional(s.string()),
        xAmzDate: s.optional(s.string()),
        xAmzAlgorithm: s.optional(s.string()),
        xAmzCredential: s.optional(s.string()),
        xAmzSecurityToken: s.optional(s.string()),
        xAmzSignature: s.optional(s.string()),
        xAmzSignedHeaders: s.optional(s.string()),
        body: provisioningTemplatesVersionsRequestSchema,
      }),
    );

  export class CreateProvisioningTemplateVersionError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Declared<"error484", unknown>
      | Declared<"error485", unknown>
      | Declared<"error486", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateProvisioningTemplateVersionError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
      { on: 484, kind: "error484", decode: { kind: "json", schema: s.unknown() } },
      { on: 485, kind: "error485", decode: { kind: "json", schema: s.unknown() } },
      { on: 486, kind: "error486", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type DeleteProvisioningTemplateRequest = {
    /** The name of the fleet provision template to delete. */
    templateName: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const deleteProvisioningTemplateRequestSchema: Schema<DeleteProvisioningTemplateRequest> =
    s.lazySchema(() =>
      s.object<DeleteProvisioningTemplateRequest>({
        templateName: s.string().check(s.minLength(1), s.maxLength(36), s.pattern("^[0-9A-Za-z_-]+$")),
        xAmzContentSha256: s.optional(s.string()),
        xAmzDate: s.optional(s.string()),
        xAmzAlgorithm: s.optional(s.string()),
        xAmzCredential: s.optional(s.string()),
        xAmzSecurityToken: s.optional(s.string()),
        xAmzSignature: s.optional(s.string()),
        xAmzSignedHeaders: s.optional(s.string()),
      }),
    );

  export class DeleteProvisioningTemplateError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Declared<"error484", unknown>
      | Declared<"error485", unknown>
      | Declared<"error486", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteProvisioningTemplateError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
      { on: 484, kind: "error484", decode: { kind: "json", schema: s.unknown() } },
      { on: 485, kind: "error485", decode: { kind: "json", schema: s.unknown() } },
      { on: 486, kind: "error486", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type DeleteProvisioningTemplateVersionRequest = {
    /** The name of the provisioning template version to delete. */
    templateName: string;
    /** The provisioning template version ID to delete. */
    versionId: number;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const deleteProvisioningTemplateVersionRequestSchema: Schema<DeleteProvisioningTemplateVersionRequest> =
    s.lazySchema(() =>
      s.object<DeleteProvisioningTemplateVersionRequest>({
        templateName: s.string().check(s.minLength(1), s.maxLength(36), s.pattern("^[0-9A-Za-z_-]+$")),
        versionId: s.int(),
        xAmzContentSha256: s.optional(s.string()),
        xAmzDate: s.optional(s.string()),
        xAmzAlgorithm: s.optional(s.string()),
        xAmzCredential: s.optional(s.string()),
        xAmzSecurityToken: s.optional(s.string()),
        xAmzSignature: s.optional(s.string()),
        xAmzSignedHeaders: s.optional(s.string()),
      }),
    );

  export class DeleteProvisioningTemplateVersionError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Declared<"error484", unknown>
      | Declared<"error485", unknown>
      | Declared<"error486", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteProvisioningTemplateVersionError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
      { on: 484, kind: "error484", decode: { kind: "json", schema: s.unknown() } },
      { on: 485, kind: "error485", decode: { kind: "json", schema: s.unknown() } },
      { on: 486, kind: "error486", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type DescribeProvisioningTemplateRequest = {
    /** The name of the provisioning template. */
    templateName: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const describeProvisioningTemplateRequestSchema: Schema<DescribeProvisioningTemplateRequest> =
    s.lazySchema(() =>
      s.object<DescribeProvisioningTemplateRequest>({
        templateName: s.string().check(s.minLength(1), s.maxLength(36), s.pattern("^[0-9A-Za-z_-]+$")),
        xAmzContentSha256: s.optional(s.string()),
        xAmzDate: s.optional(s.string()),
        xAmzAlgorithm: s.optional(s.string()),
        xAmzCredential: s.optional(s.string()),
        xAmzSecurityToken: s.optional(s.string()),
        xAmzSignature: s.optional(s.string()),
        xAmzSignedHeaders: s.optional(s.string()),
      }),
    );

  export class DescribeProvisioningTemplateError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Declared<"error484", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeProvisioningTemplateError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
      { on: 484, kind: "error484", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type DescribeProvisioningTemplateVersionRequest = {
    /** The template name. */
    templateName: string;
    /** The provisioning template version ID. */
    versionId: number;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const describeProvisioningTemplateVersionRequestSchema: Schema<DescribeProvisioningTemplateVersionRequest> =
    s.lazySchema(() =>
      s.object<DescribeProvisioningTemplateVersionRequest>({
        templateName: s.string().check(s.minLength(1), s.maxLength(36), s.pattern("^[0-9A-Za-z_-]+$")),
        versionId: s.int(),
        xAmzContentSha256: s.optional(s.string()),
        xAmzDate: s.optional(s.string()),
        xAmzAlgorithm: s.optional(s.string()),
        xAmzCredential: s.optional(s.string()),
        xAmzSecurityToken: s.optional(s.string()),
        xAmzSignature: s.optional(s.string()),
        xAmzSignedHeaders: s.optional(s.string()),
      }),
    );

  export class DescribeProvisioningTemplateVersionError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Declared<"error484", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeProvisioningTemplateVersionError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
      { on: 484, kind: "error484", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type ListProvisioningTemplateVersionsRequest = {
    /** The name of the provisioning template. */
    templateName: string;
    /** The maximum number of results to return at one time. */
    maxResults?: number;
    /** A token to retrieve the next set of results. */
    nextToken?: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const listProvisioningTemplateVersionsRequestSchema: Schema<ListProvisioningTemplateVersionsRequest> =
    s.lazySchema(() =>
      s.object<ListProvisioningTemplateVersionsRequest>({
        templateName: s.string().check(s.minLength(1), s.maxLength(36), s.pattern("^[0-9A-Za-z_-]+$")),
        maxResults: s.optional(s.int().check(s.gte(1), s.lte(250))),
        nextToken: s.optional(s.string()),
        xAmzContentSha256: s.optional(s.string()),
        xAmzDate: s.optional(s.string()),
        xAmzAlgorithm: s.optional(s.string()),
        xAmzCredential: s.optional(s.string()),
        xAmzSecurityToken: s.optional(s.string()),
        xAmzSignature: s.optional(s.string()),
        xAmzSignedHeaders: s.optional(s.string()),
      }),
    );

  export class ListProvisioningTemplateVersionsError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Declared<"error484", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListProvisioningTemplateVersionsError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
      { on: 484, kind: "error484", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type ListProvisioningTemplatesRequest = {
    /** The maximum number of results to return at one time. */
    maxResults?: number;
    /** A token to retrieve the next set of results. */
    nextToken?: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const listProvisioningTemplatesRequestSchema: Schema<ListProvisioningTemplatesRequest> =
    s.lazySchema(() =>
      s.object<ListProvisioningTemplatesRequest>({
        maxResults: s.optional(s.int().check(s.gte(1), s.lte(250))),
        nextToken: s.optional(s.string()),
        xAmzContentSha256: s.optional(s.string()),
        xAmzDate: s.optional(s.string()),
        xAmzAlgorithm: s.optional(s.string()),
        xAmzCredential: s.optional(s.string()),
        xAmzSecurityToken: s.optional(s.string()),
        xAmzSignature: s.optional(s.string()),
        xAmzSignedHeaders: s.optional(s.string()),
      }),
    );

  export class ListProvisioningTemplatesError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListProvisioningTemplatesError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type UpdateProvisioningTemplateRequest = {
    /** The name of the provisioning template. */
    templateName: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
    body: ProvisioningTemplatesRequestUpdateProvisioningTemplate;
  };

  export const updateProvisioningTemplateRequestSchema: Schema<UpdateProvisioningTemplateRequest> =
    s.lazySchema(() =>
      s.object<UpdateProvisioningTemplateRequest>({
        templateName: s.string().check(s.minLength(1), s.maxLength(36), s.pattern("^[0-9A-Za-z_-]+$")),
        xAmzContentSha256: s.optional(s.string()),
        xAmzDate: s.optional(s.string()),
        xAmzAlgorithm: s.optional(s.string()),
        xAmzCredential: s.optional(s.string()),
        xAmzSecurityToken: s.optional(s.string()),
        xAmzSignature: s.optional(s.string()),
        xAmzSignedHeaders: s.optional(s.string()),
        body: provisioningTemplatesRequestUpdateProvisioningTemplateSchema,
      }),
    );

  export class UpdateProvisioningTemplateError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Declared<"error484", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateProvisioningTemplateError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
      { on: 484, kind: "error484", decode: { kind: "json", schema: s.unknown() } },
    ];
  }
}
