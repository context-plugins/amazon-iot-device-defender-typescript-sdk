import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  describeManagedJobTemplateResponseInternalSchema,
  type DescribeManagedJobTemplateResponse,
} from "../models/describe-managed-job-template-response.js";
import {
  listManagedJobTemplatesResponseInternalSchema,
  type ListManagedJobTemplatesResponse,
} from "../models/list-managed-job-templates-response.js";
import type { Servers } from "../servers.js";

export class ManagedJobTemplates {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Amazon IoT Device Defender Describe Managed Job Template
   *
   * @remarks
   * View details of a managed job template.
   *
   * @returns Success
   *
   * @throws {@link ManagedJobTemplates.DescribeManagedJobTemplateError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeManagedJobTemplate(
    request: ManagedJobTemplates.DescribeManagedJobTemplateRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeManagedJobTemplateResponse, ManagedJobTemplates.DescribeManagedJobTemplateError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/managed-job-templates/{templateName}"),
        auth: this.#auth.hmac,
        pathParams: [{ name: "templateName", value: request.templateName, schema: s.string() }],
        query: [{ name: "templateVersion", value: request.templateVersion, schema: s.optional(s.string()) }],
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
        success: { kind: "json", schema: describeManagedJobTemplateResponseInternalSchema },
        errorFactory: ManagedJobTemplates.DescribeManagedJobTemplateError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender List Managed Job Templates
   *
   * @remarks
   * Returns a list of managed job templates.
   *
   * @returns Success
   *
   * @throws {@link ManagedJobTemplates.ListManagedJobTemplatesError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listManagedJobTemplates(
    request: ManagedJobTemplates.ListManagedJobTemplatesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListManagedJobTemplatesResponse, ManagedJobTemplates.ListManagedJobTemplatesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/managed-job-templates"),
        auth: this.#auth.hmac,
        pathParams: [],
        query: [
          { name: "templateName", value: request.templateName, schema: s.optional(s.string()) },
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
        success: { kind: "json", schema: listManagedJobTemplatesResponseInternalSchema },
        errorFactory: ManagedJobTemplates.ListManagedJobTemplatesError,
      },
      options,
    );
  }
}

export namespace ManagedJobTemplates {
  export type DescribeManagedJobTemplateRequest = {
    /** The unique name of a managed job template, which is required. */
    templateName: string;
    /**
     * An optional parameter to specify version of a managed template. If not specified, the
     * pre-defined default version is returned.
     */
    templateVersion?: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const describeManagedJobTemplateRequestSchema: Schema<DescribeManagedJobTemplateRequest> =
    s.lazySchema(() =>
      s.object<DescribeManagedJobTemplateRequest>({
        templateName: s.string().check(s.minLength(1), s.maxLength(64)),
        templateVersion: s.optional(s.string().check(s.pattern("^[1-9]+.[0-9]+"))),
        xAmzContentSha256: s.optional(s.string()),
        xAmzDate: s.optional(s.string()),
        xAmzAlgorithm: s.optional(s.string()),
        xAmzCredential: s.optional(s.string()),
        xAmzSecurityToken: s.optional(s.string()),
        xAmzSignature: s.optional(s.string()),
        xAmzSignedHeaders: s.optional(s.string()),
      }),
    );

  export class DescribeManagedJobTemplateError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeManagedJobTemplateError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type ListManagedJobTemplatesRequest = {
    /**
     * An optional parameter for template name. If specified, only the versions of the managed job
     * templates that have the specified template name will be returned.
     */
    templateName?: string;
    /** Maximum number of entries that can be returned. */
    maxResults?: number;
    /** The token to retrieve the next set of results. */
    nextToken?: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const listManagedJobTemplatesRequestSchema: Schema<ListManagedJobTemplatesRequest> = s.lazySchema(
    () =>
      s.object<ListManagedJobTemplatesRequest>({
        templateName: s.optional(s.string().check(s.minLength(1), s.maxLength(64))),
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

  export class ListManagedJobTemplatesError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListManagedJobTemplatesError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
    ];
  }
}
