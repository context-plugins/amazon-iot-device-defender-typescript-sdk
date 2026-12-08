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
  createDomainConfigurationResponseInternalSchema,
  type CreateDomainConfigurationResponse,
} from "../models/create-domain-configuration-response.js";
import {
  describeDomainConfigurationResponseInternalSchema,
  type DescribeDomainConfigurationResponse,
} from "../models/describe-domain-configuration-response.js";
import {
  domainConfigurationsRequestUpdateDomainConfigurationInternalSchema,
  domainConfigurationsRequestUpdateDomainConfigurationSchema,
  type DomainConfigurationsRequestUpdateDomainConfiguration,
} from "../models/domain-configurations-request-update-domain-configuration.js";
import {
  domainConfigurationsRequestInternalSchema,
  domainConfigurationsRequestSchema,
  type DomainConfigurationsRequest,
} from "../models/domain-configurations-request.js";
import {
  listDomainConfigurationsResponseInternalSchema,
  type ListDomainConfigurationsResponse,
} from "../models/list-domain-configurations-response.js";
import { serviceTypeSchema, type ServiceType } from "../models/service-type.js";
import {
  updateDomainConfigurationResponseInternalSchema,
  type UpdateDomainConfigurationResponse,
} from "../models/update-domain-configuration-response.js";
import type { Servers } from "../servers.js";

export class DomainConfigurations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Amazon IoT Device Defender Create Domain Configuration
   *
   * @remarks
   * Creates a domain configuration.
   *
   * Requires permission to access the CreateDomainConfiguration action.
   *
   * @returns Success
   *
   * @throws {@link DomainConfigurations.CreateDomainConfigurationError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createDomainConfiguration(
    request: DomainConfigurations.CreateDomainConfigurationRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateDomainConfigurationResponse, DomainConfigurations.CreateDomainConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/domainConfigurations/{domainConfigurationName}"),
        auth: this.#auth.hmac,
        pathParams: [
          { name: "domainConfigurationName", value: request.domainConfigurationName, schema: s.string() },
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
        body: { kind: "json", value: request.body, schema: domainConfigurationsRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: createDomainConfigurationResponseInternalSchema },
        errorFactory: DomainConfigurations.CreateDomainConfigurationError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Delete Domain Configuration
   *
   * @remarks
   * Deletes the specified domain configuration.
   *
   * Requires permission to access the DeleteDomainConfiguration action.
   *
   * @returns Success
   *
   * @throws {@link DomainConfigurations.DeleteDomainConfigurationError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteDomainConfiguration(
    request: DomainConfigurations.DeleteDomainConfigurationRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, DomainConfigurations.DeleteDomainConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/domainConfigurations/{domainConfigurationName}"),
        auth: this.#auth.hmac,
        pathParams: [
          { name: "domainConfigurationName", value: request.domainConfigurationName, schema: s.string() },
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
        errorFactory: DomainConfigurations.DeleteDomainConfigurationError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Describe Domain Configuration
   *
   * @remarks
   * Gets summary information about a domain configuration.
   *
   * Requires permission to access the DescribeDomainConfiguration action.
   *
   * @returns Success
   *
   * @throws {@link DomainConfigurations.DescribeDomainConfigurationError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeDomainConfiguration(
    request: DomainConfigurations.DescribeDomainConfigurationRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeDomainConfigurationResponse, DomainConfigurations.DescribeDomainConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/domainConfigurations/{domainConfigurationName}"),
        auth: this.#auth.hmac,
        pathParams: [
          { name: "domainConfigurationName", value: request.domainConfigurationName, schema: s.string() },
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
        success: { kind: "json", schema: describeDomainConfigurationResponseInternalSchema },
        errorFactory: DomainConfigurations.DescribeDomainConfigurationError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender List Domain Configurations
   *
   * @remarks
   * Gets a list of domain configurations for the user. This list is sorted alphabetically by domain
   * configuration name.
   *
   * Requires permission to access the ListDomainConfigurations action.
   *
   * @returns Success
   *
   * @throws {@link DomainConfigurations.ListDomainConfigurationsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listDomainConfigurations(
    request: DomainConfigurations.ListDomainConfigurationsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListDomainConfigurationsResponse, DomainConfigurations.ListDomainConfigurationsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/domainConfigurations"),
        auth: this.#auth.hmac,
        pathParams: [],
        query: [
          { name: "marker", value: request.marker, schema: s.optional(s.string()) },
          { name: "pageSize", value: request.pageSize, schema: s.optional(s.int()) },
          {
            name: "serviceType",
            value: request.serviceType,
            schema: s.optional(s.lazy(() => serviceTypeSchema)),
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
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listDomainConfigurationsResponseInternalSchema },
        errorFactory: DomainConfigurations.ListDomainConfigurationsError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Update Domain Configuration
   *
   * @remarks
   * Updates values stored in the domain configuration. Domain configurations for default endpoints
   * can't be updated.
   *
   * Requires permission to access the UpdateDomainConfiguration action.
   *
   * @returns Success
   *
   * @throws {@link DomainConfigurations.UpdateDomainConfigurationError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateDomainConfiguration(
    request: DomainConfigurations.UpdateDomainConfigurationRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateDomainConfigurationResponse, DomainConfigurations.UpdateDomainConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/domainConfigurations/{domainConfigurationName}"),
        auth: this.#auth.hmac,
        pathParams: [
          { name: "domainConfigurationName", value: request.domainConfigurationName, schema: s.string() },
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
        body: {
          kind: "json",
          value: request.body,
          schema: domainConfigurationsRequestUpdateDomainConfigurationInternalSchema,
        },
      },
      {
        success: { kind: "json", schema: updateDomainConfigurationResponseInternalSchema },
        errorFactory: DomainConfigurations.UpdateDomainConfigurationError,
      },
      options,
    );
  }
}

export namespace DomainConfigurations {
  export type CreateDomainConfigurationRequest = {
    /** The name of the domain configuration. This value must be unique to a region. */
    domainConfigurationName: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
    body: DomainConfigurationsRequest;
  };

  export const createDomainConfigurationRequestSchema: Schema<CreateDomainConfigurationRequest> =
    s.lazySchema(() =>
      s.object<CreateDomainConfigurationRequest>({
        domainConfigurationName: s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[\\w.-]+")),
        xAmzContentSha256: s.optional(s.string()),
        xAmzDate: s.optional(s.string()),
        xAmzAlgorithm: s.optional(s.string()),
        xAmzCredential: s.optional(s.string()),
        xAmzSecurityToken: s.optional(s.string()),
        xAmzSignature: s.optional(s.string()),
        xAmzSignedHeaders: s.optional(s.string()),
        body: domainConfigurationsRequestSchema,
      }),
    );

  export class CreateDomainConfigurationError extends ApiError {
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

    static readonly errors: ErrorDecoders<CreateDomainConfigurationError> = [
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

  export type DeleteDomainConfigurationRequest = {
    /** The name of the domain configuration to be deleted. */
    domainConfigurationName: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const deleteDomainConfigurationRequestSchema: Schema<DeleteDomainConfigurationRequest> =
    s.lazySchema(() =>
      s.object<DeleteDomainConfigurationRequest>({
        domainConfigurationName: s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[\\w.-]+")),
        xAmzContentSha256: s.optional(s.string()),
        xAmzDate: s.optional(s.string()),
        xAmzAlgorithm: s.optional(s.string()),
        xAmzCredential: s.optional(s.string()),
        xAmzSecurityToken: s.optional(s.string()),
        xAmzSignature: s.optional(s.string()),
        xAmzSignedHeaders: s.optional(s.string()),
      }),
    );

  export class DeleteDomainConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Declared<"error484", unknown>
      | Declared<"error485", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteDomainConfigurationError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
      { on: 484, kind: "error484", decode: { kind: "json", schema: s.unknown() } },
      { on: 485, kind: "error485", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type DescribeDomainConfigurationRequest = {
    /** The name of the domain configuration. */
    domainConfigurationName: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const describeDomainConfigurationRequestSchema: Schema<DescribeDomainConfigurationRequest> =
    s.lazySchema(() =>
      s.object<DescribeDomainConfigurationRequest>({
        domainConfigurationName: s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[\\w.:-]+")),
        xAmzContentSha256: s.optional(s.string()),
        xAmzDate: s.optional(s.string()),
        xAmzAlgorithm: s.optional(s.string()),
        xAmzCredential: s.optional(s.string()),
        xAmzSecurityToken: s.optional(s.string()),
        xAmzSignature: s.optional(s.string()),
        xAmzSignedHeaders: s.optional(s.string()),
      }),
    );

  export class DescribeDomainConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Declared<"error484", unknown>
      | Declared<"error485", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeDomainConfigurationError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
      { on: 484, kind: "error484", decode: { kind: "json", schema: s.unknown() } },
      { on: 485, kind: "error485", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type ListDomainConfigurationsRequest = {
    /** The marker for the next set of results. */
    marker?: string;
    /** The result page size. */
    pageSize?: number;
    /** The type of service delivered by the endpoint. */
    serviceType?: ServiceType;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const listDomainConfigurationsRequestSchema: Schema<ListDomainConfigurationsRequest> = s.lazySchema(
    () =>
      s.object<ListDomainConfigurationsRequest>({
        marker: s.optional(s.string().check(s.maxLength(1024), s.pattern("[A-Za-z0-9+/]+={0,2}"))),
        pageSize: s.optional(s.int().check(s.gte(1), s.lte(250))),
        serviceType: s.optional(s.lazy(() => serviceTypeSchema)),
        xAmzContentSha256: s.optional(s.string()),
        xAmzDate: s.optional(s.string()),
        xAmzAlgorithm: s.optional(s.string()),
        xAmzCredential: s.optional(s.string()),
        xAmzSecurityToken: s.optional(s.string()),
        xAmzSignature: s.optional(s.string()),
        xAmzSignedHeaders: s.optional(s.string()),
      }),
  );

  export class ListDomainConfigurationsError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Declared<"error484", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListDomainConfigurationsError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
      { on: 484, kind: "error484", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type UpdateDomainConfigurationRequest = {
    /** The name of the domain configuration to be updated. */
    domainConfigurationName: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
    body: DomainConfigurationsRequestUpdateDomainConfiguration;
  };

  export const updateDomainConfigurationRequestSchema: Schema<UpdateDomainConfigurationRequest> =
    s.lazySchema(() =>
      s.object<UpdateDomainConfigurationRequest>({
        domainConfigurationName: s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[\\w.:-]+")),
        xAmzContentSha256: s.optional(s.string()),
        xAmzDate: s.optional(s.string()),
        xAmzAlgorithm: s.optional(s.string()),
        xAmzCredential: s.optional(s.string()),
        xAmzSecurityToken: s.optional(s.string()),
        xAmzSignature: s.optional(s.string()),
        xAmzSignedHeaders: s.optional(s.string()),
        body: domainConfigurationsRequestUpdateDomainConfigurationSchema,
      }),
    );

  export class UpdateDomainConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Declared<"error484", unknown>
      | Declared<"error485", unknown>
      | Declared<"error486", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateDomainConfigurationError> = [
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
