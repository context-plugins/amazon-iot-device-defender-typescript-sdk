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
  getTopicRuleResponseInternalSchema,
  type GetTopicRuleResponse,
} from "../models/get-topic-rule-response.js";
import {
  listTopicRulesResponseInternalSchema,
  type ListTopicRulesResponse,
} from "../models/list-topic-rules-response.js";
import {
  rulesRequestInternalSchema,
  rulesRequestSchema,
  type RulesRequest,
} from "../models/rules-request.js";
import type { Servers } from "../servers.js";

export class Rules {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Amazon IoT Device Defender Create Topic Rule
   *
   * @remarks
   * Creates a rule. Creating rules is an administrator-level action. Any user who has permission to
   * create rules will be able to access data processed by the rule.
   *
   * Requires permission to access the CreateTopicRule action.
   *
   * @returns Success
   *
   * @throws {@link Rules.CreateTopicRuleError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createTopicRule(
    request: Rules.CreateTopicRuleRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Rules.CreateTopicRuleError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/rules/{ruleName}"),
        auth: this.#auth.hmac,
        pathParams: [{ name: "ruleName", value: request.ruleName, schema: s.string() }],
        query: [],
        headers: [
          { name: "X-Amz-Content-Sha256", value: request.xAmzContentSha256, schema: s.optional(s.string()) },
          { name: "X-Amz-Date", value: request.xAmzDate, schema: s.optional(s.string()) },
          { name: "X-Amz-Algorithm", value: request.xAmzAlgorithm, schema: s.optional(s.string()) },
          { name: "X-Amz-Credential", value: request.xAmzCredential, schema: s.optional(s.string()) },
          { name: "X-Amz-Security-Token", value: request.xAmzSecurityToken, schema: s.optional(s.string()) },
          { name: "X-Amz-Signature", value: request.xAmzSignature, schema: s.optional(s.string()) },
          { name: "X-Amz-SignedHeaders", value: request.xAmzSignedHeaders, schema: s.optional(s.string()) },
          { name: "x-amz-tagging", value: request.xAmzTagging, schema: s.optional(s.string()) },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "json", value: request.body, schema: rulesRequestInternalSchema },
      },
      {
        success: { kind: "empty" },
        errorFactory: Rules.CreateTopicRuleError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Delete Topic Rule
   *
   * @remarks
   * Deletes the rule.
   *
   * Requires permission to access the DeleteTopicRule action.
   *
   * @returns Success
   *
   * @throws {@link Rules.DeleteTopicRuleError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteTopicRule(
    request: Rules.DeleteTopicRuleRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Rules.DeleteTopicRuleError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/rules/{ruleName}"),
        auth: this.#auth.hmac,
        pathParams: [{ name: "ruleName", value: request.ruleName, schema: s.string() }],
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
        success: { kind: "empty" },
        errorFactory: Rules.DeleteTopicRuleError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Disable Topic Rule
   *
   * @remarks
   * Disables the rule.
   *
   * Requires permission to access the DisableTopicRule action.
   *
   * @returns Success
   *
   * @throws {@link Rules.DisableTopicRuleError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  disableTopicRule(
    request: Rules.DisableTopicRuleRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Rules.DisableTopicRuleError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/rules/{ruleName}/disable"),
        auth: this.#auth.hmac,
        pathParams: [{ name: "ruleName", value: request.ruleName, schema: s.string() }],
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
        success: { kind: "empty" },
        errorFactory: Rules.DisableTopicRuleError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Enable Topic Rule
   *
   * @remarks
   * Enables the rule.
   *
   * Requires permission to access the EnableTopicRule action.
   *
   * @returns Success
   *
   * @throws {@link Rules.EnableTopicRuleError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  enableTopicRule(
    request: Rules.EnableTopicRuleRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Rules.EnableTopicRuleError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/rules/{ruleName}/enable"),
        auth: this.#auth.hmac,
        pathParams: [{ name: "ruleName", value: request.ruleName, schema: s.string() }],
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
        success: { kind: "empty" },
        errorFactory: Rules.EnableTopicRuleError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Get Topic Rule
   *
   * @remarks
   * Gets information about the rule.
   *
   * Requires permission to access the GetTopicRule action.
   *
   * @returns Success
   *
   * @throws {@link Rules.GetTopicRuleError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getTopicRule(
    request: Rules.GetTopicRuleRequest,
    options?: RequestOptions,
  ): ApiPromise<GetTopicRuleResponse, Rules.GetTopicRuleError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/rules/{ruleName}"),
        auth: this.#auth.hmac,
        pathParams: [{ name: "ruleName", value: request.ruleName, schema: s.string() }],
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
        success: { kind: "json", schema: getTopicRuleResponseInternalSchema },
        errorFactory: Rules.GetTopicRuleError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender List Topic Rules
   *
   * @remarks
   * Lists the rules for the specific topic.
   *
   * Requires permission to access the ListTopicRules action.
   *
   * @returns Success
   *
   * @throws {@link Rules.ListTopicRulesError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listTopicRules(
    request: Rules.ListTopicRulesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListTopicRulesResponse, Rules.ListTopicRulesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/rules"),
        auth: this.#auth.hmac,
        pathParams: [],
        query: [
          { name: "topic", value: request.topic, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "ruleDisabled", value: request.ruleDisabled, schema: s.optional(s.boolean()) },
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
        success: { kind: "json", schema: listTopicRulesResponseInternalSchema },
        errorFactory: Rules.ListTopicRulesError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Replace Topic Rule
   *
   * @remarks
   * Replaces the rule. You must specify all parameters for the new rule. Creating rules is an
   * administrator-level action. Any user who has permission to create rules will be able to access
   * data processed by the rule.
   *
   * Requires permission to access the ReplaceTopicRule action.
   *
   * @returns Success
   *
   * @throws {@link Rules.ReplaceTopicRuleError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  replaceTopicRule(
    request: Rules.ReplaceTopicRuleRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Rules.ReplaceTopicRuleError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/rules/{ruleName}"),
        auth: this.#auth.hmac,
        pathParams: [{ name: "ruleName", value: request.ruleName, schema: s.string() }],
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
        body: { kind: "json", value: request.body, schema: rulesRequestInternalSchema },
      },
      {
        success: { kind: "empty" },
        errorFactory: Rules.ReplaceTopicRuleError,
      },
      options,
    );
  }
}

export namespace Rules {
  export type CreateTopicRuleRequest = {
    /** The name of the rule. */
    ruleName: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
    /**
     * <p>Metadata which can be used to manage the topic rule.</p> <note> <p>For URI Request
     * parameters use format: ...key1=value1&amp;key2=value2...</p> <p>For the CLI command-line
     * parameter use format: --tags "key1=value1&amp;key2=value2..."</p> <p>For the cli-input-json
     * file use format: "tags": "key1=value1&amp;key2=value2..."</p> </note>
     */
    xAmzTagging?: string;
    body: RulesRequest;
  };

  export const createTopicRuleRequestSchema: Schema<CreateTopicRuleRequest> = s.lazySchema(() =>
    s.object<CreateTopicRuleRequest>({
      ruleName: s.string().check(s.minLength(1), s.maxLength(128), s.pattern("^[a-zA-Z0-9_]+$")),
      xAmzContentSha256: s.optional(s.string()),
      xAmzDate: s.optional(s.string()),
      xAmzAlgorithm: s.optional(s.string()),
      xAmzCredential: s.optional(s.string()),
      xAmzSecurityToken: s.optional(s.string()),
      xAmzSignature: s.optional(s.string()),
      xAmzSignedHeaders: s.optional(s.string()),
      xAmzTagging: s.optional(s.string()),
      body: rulesRequestSchema,
    }),
  );

  export class CreateTopicRuleError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Declared<"error484", unknown>
      | Declared<"error485", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateTopicRuleError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
      { on: 484, kind: "error484", decode: { kind: "json", schema: s.unknown() } },
      { on: 485, kind: "error485", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type DeleteTopicRuleRequest = {
    /** The name of the rule. */
    ruleName: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const deleteTopicRuleRequestSchema: Schema<DeleteTopicRuleRequest> = s.lazySchema(() =>
    s.object<DeleteTopicRuleRequest>({
      ruleName: s.string().check(s.minLength(1), s.maxLength(128), s.pattern("^[a-zA-Z0-9_]+$")),
      xAmzContentSha256: s.optional(s.string()),
      xAmzDate: s.optional(s.string()),
      xAmzAlgorithm: s.optional(s.string()),
      xAmzCredential: s.optional(s.string()),
      xAmzSecurityToken: s.optional(s.string()),
      xAmzSignature: s.optional(s.string()),
      xAmzSignedHeaders: s.optional(s.string()),
    }),
  );

  export class DeleteTopicRuleError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Declared<"error484", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteTopicRuleError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
      { on: 484, kind: "error484", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type DisableTopicRuleRequest = {
    /** The name of the rule to disable. */
    ruleName: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const disableTopicRuleRequestSchema: Schema<DisableTopicRuleRequest> = s.lazySchema(() =>
    s.object<DisableTopicRuleRequest>({
      ruleName: s.string().check(s.minLength(1), s.maxLength(128), s.pattern("^[a-zA-Z0-9_]+$")),
      xAmzContentSha256: s.optional(s.string()),
      xAmzDate: s.optional(s.string()),
      xAmzAlgorithm: s.optional(s.string()),
      xAmzCredential: s.optional(s.string()),
      xAmzSecurityToken: s.optional(s.string()),
      xAmzSignature: s.optional(s.string()),
      xAmzSignedHeaders: s.optional(s.string()),
    }),
  );

  export class DisableTopicRuleError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Declared<"error484", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<DisableTopicRuleError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
      { on: 484, kind: "error484", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type EnableTopicRuleRequest = {
    /** The name of the topic rule to enable. */
    ruleName: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const enableTopicRuleRequestSchema: Schema<EnableTopicRuleRequest> = s.lazySchema(() =>
    s.object<EnableTopicRuleRequest>({
      ruleName: s.string().check(s.minLength(1), s.maxLength(128), s.pattern("^[a-zA-Z0-9_]+$")),
      xAmzContentSha256: s.optional(s.string()),
      xAmzDate: s.optional(s.string()),
      xAmzAlgorithm: s.optional(s.string()),
      xAmzCredential: s.optional(s.string()),
      xAmzSecurityToken: s.optional(s.string()),
      xAmzSignature: s.optional(s.string()),
      xAmzSignedHeaders: s.optional(s.string()),
    }),
  );

  export class EnableTopicRuleError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Declared<"error484", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<EnableTopicRuleError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
      { on: 484, kind: "error484", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type GetTopicRuleRequest = {
    /** The name of the rule. */
    ruleName: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const getTopicRuleRequestSchema: Schema<GetTopicRuleRequest> = s.lazySchema(() =>
    s.object<GetTopicRuleRequest>({
      ruleName: s.string().check(s.minLength(1), s.maxLength(128), s.pattern("^[a-zA-Z0-9_]+$")),
      xAmzContentSha256: s.optional(s.string()),
      xAmzDate: s.optional(s.string()),
      xAmzAlgorithm: s.optional(s.string()),
      xAmzCredential: s.optional(s.string()),
      xAmzSecurityToken: s.optional(s.string()),
      xAmzSignature: s.optional(s.string()),
      xAmzSignedHeaders: s.optional(s.string()),
    }),
  );

  export class GetTopicRuleError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetTopicRuleError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type ListTopicRulesRequest = {
    /** The topic. */
    topic?: string;
    /** The maximum number of results to return. */
    maxResults?: number;
    /**
     * To retrieve the next set of results, the <code>nextToken</code> value from a previous
     * response; otherwise <b>null</b> to receive the first set of results.
     */
    nextToken?: string;
    /** Specifies whether the rule is disabled. */
    ruleDisabled?: boolean;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const listTopicRulesRequestSchema: Schema<ListTopicRulesRequest> = s.lazySchema(() =>
    s.object<ListTopicRulesRequest>({
      topic: s.optional(s.string()),
      maxResults: s.optional(s.int().check(s.gte(1), s.lte(10000))),
      nextToken: s.optional(s.string()),
      ruleDisabled: s.optional(s.boolean()),
      xAmzContentSha256: s.optional(s.string()),
      xAmzDate: s.optional(s.string()),
      xAmzAlgorithm: s.optional(s.string()),
      xAmzCredential: s.optional(s.string()),
      xAmzSecurityToken: s.optional(s.string()),
      xAmzSignature: s.optional(s.string()),
      xAmzSignedHeaders: s.optional(s.string()),
    }),
  );

  export class ListTopicRulesError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListTopicRulesError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type ReplaceTopicRuleRequest = {
    /** The name of the rule. */
    ruleName: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
    body: RulesRequest;
  };

  export const replaceTopicRuleRequestSchema: Schema<ReplaceTopicRuleRequest> = s.lazySchema(() =>
    s.object<ReplaceTopicRuleRequest>({
      ruleName: s.string().check(s.minLength(1), s.maxLength(128), s.pattern("^[a-zA-Z0-9_]+$")),
      xAmzContentSha256: s.optional(s.string()),
      xAmzDate: s.optional(s.string()),
      xAmzAlgorithm: s.optional(s.string()),
      xAmzCredential: s.optional(s.string()),
      xAmzSecurityToken: s.optional(s.string()),
      xAmzSignature: s.optional(s.string()),
      xAmzSignedHeaders: s.optional(s.string()),
      body: rulesRequestSchema,
    }),
  );

  export class ReplaceTopicRuleError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Declared<"error484", unknown>
      | Declared<"error485", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<ReplaceTopicRuleError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
      { on: 484, kind: "error484", decode: { kind: "json", schema: s.unknown() } },
      { on: 485, kind: "error485", decode: { kind: "json", schema: s.unknown() } },
    ];
  }
}
