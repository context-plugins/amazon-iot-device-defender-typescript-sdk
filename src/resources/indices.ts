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
  describeIndexResponseInternalSchema,
  type DescribeIndexResponse,
} from "../models/describe-index-response.js";
import {
  getBucketsAggregationResponseSchema,
  type GetBucketsAggregationResponse,
} from "../models/get-buckets-aggregation-response.js";
import {
  getCardinalityResponseSchema,
  type GetCardinalityResponse,
} from "../models/get-cardinality-response.js";
import {
  getPercentilesResponseInternalSchema,
  type GetPercentilesResponse,
} from "../models/get-percentiles-response.js";
import {
  getStatisticsResponseSchema,
  type GetStatisticsResponse,
} from "../models/get-statistics-response.js";
import {
  indicesBucketsRequestInternalSchema,
  type IndicesBucketsRequest,
} from "../models/indices-buckets-request.js";
import {
  indicesCardinalityRequestInternalSchema,
  type IndicesCardinalityRequest,
} from "../models/indices-cardinality-request.js";
import {
  indicesPercentilesRequestInternalSchema,
  type IndicesPercentilesRequest,
} from "../models/indices-percentiles-request.js";
import {
  indicesSearchRequestInternalSchema,
  type IndicesSearchRequest,
} from "../models/indices-search-request.js";
import {
  indicesStatisticsRequestInternalSchema,
  type IndicesStatisticsRequest,
} from "../models/indices-statistics-request.js";
import {
  listIndicesResponseInternalSchema,
  type ListIndicesResponse,
} from "../models/list-indices-response.js";
import {
  searchIndexResponseInternalSchema,
  type SearchIndexResponse,
} from "../models/search-index-response.js";
import type { Servers } from "../servers.js";

export class Indices {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Amazon IoT Device Defender Describe Index
   *
   * @remarks
   * Describes a search index.
   *
   * Requires permission to access the DescribeIndex action.
   *
   * @returns Success
   *
   * @throws {@link Indices.DescribeIndexError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeIndex(
    request: Indices.DescribeIndexRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeIndexResponse, Indices.DescribeIndexError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/indices/{indexName}"),
        auth: this.#auth.hmac,
        pathParams: [{ name: "indexName", value: request.indexName, schema: s.string() }],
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
        success: { kind: "json", schema: describeIndexResponseInternalSchema },
        errorFactory: Indices.DescribeIndexError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Get Buckets Aggregation
   *
   * @remarks
   * Aggregates on indexed data with search queries pertaining to particular fields.
   *
   * Requires permission to access the GetBucketsAggregation action.
   *
   * @returns Success
   *
   * @throws {@link Indices.GetBucketsAggregationError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getBucketsAggregation(
    request: Indices.GetBucketsAggregationRequest,
    options?: RequestOptions,
  ): ApiPromise<GetBucketsAggregationResponse, Indices.GetBucketsAggregationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/indices/buckets"),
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
        body: { kind: "json", value: request.body, schema: indicesBucketsRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: getBucketsAggregationResponseSchema },
        errorFactory: Indices.GetBucketsAggregationError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Get Cardinality
   *
   * @remarks
   * Returns the approximate count of unique values that match the query.
   *
   * Requires permission to access the GetCardinality action.
   *
   * @returns Success
   *
   * @throws {@link Indices.GetCardinalityError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getCardinality(
    request: Indices.GetCardinalityRequest,
    options?: RequestOptions,
  ): ApiPromise<GetCardinalityResponse, Indices.GetCardinalityError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/indices/cardinality"),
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
        body: { kind: "json", value: request.body, schema: indicesCardinalityRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: getCardinalityResponseSchema },
        errorFactory: Indices.GetCardinalityError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Get Percentiles
   *
   * @remarks
   * Groups the aggregated values that match the query into percentile groupings. The default
   * percentile groupings are: 1,5,25,50,75,95,99, although you can specify your own when you call
   * GetPercentiles. This function returns a value for each percentile group specified (or the
   * default percentile groupings). The percentile group "1" contains the aggregated field value
   * that occurs in approximately one percent of the values that match the query. The percentile
   * group "5" contains the aggregated field value that occurs in approximately five percent of the
   * values that match the query, and so on. The result is an approximation, the more values that
   * match the query, the more accurate the percentile values.
   *
   * Requires permission to access the GetPercentiles action.
   *
   * @returns Success
   *
   * @throws {@link Indices.GetPercentilesError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getPercentiles(
    request: Indices.GetPercentilesRequest,
    options?: RequestOptions,
  ): ApiPromise<GetPercentilesResponse, Indices.GetPercentilesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/indices/percentiles"),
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
        body: { kind: "json", value: request.body, schema: indicesPercentilesRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: getPercentilesResponseInternalSchema },
        errorFactory: Indices.GetPercentilesError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Get Statistics
   *
   * @remarks
   * Returns the count, average, sum, minimum, maximum, sum of squares, variance, and standard
   * deviation for the specified aggregated field. If the aggregation field is of type String, only
   * the count statistic is returned.
   *
   * Requires permission to access the GetStatistics action.
   *
   * @returns Success
   *
   * @throws {@link Indices.GetStatisticsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getStatistics(
    request: Indices.GetStatisticsRequest,
    options?: RequestOptions,
  ): ApiPromise<GetStatisticsResponse, Indices.GetStatisticsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/indices/statistics"),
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
        body: { kind: "json", value: request.body, schema: indicesStatisticsRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: getStatisticsResponseSchema },
        errorFactory: Indices.GetStatisticsError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender List Indices
   *
   * @remarks
   * Lists the search indices.
   *
   * Requires permission to access the ListIndices action.
   *
   * @returns Success
   *
   * @throws {@link Indices.ListIndicesError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listIndices(
    request: Indices.ListIndicesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListIndicesResponse, Indices.ListIndicesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/indices"),
        auth: this.#auth.hmac,
        pathParams: [],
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
        success: { kind: "json", schema: listIndicesResponseInternalSchema },
        errorFactory: Indices.ListIndicesError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Search Index
   *
   * @remarks
   * The query search index.
   *
   * Requires permission to access the SearchIndex action.
   *
   * @returns Success
   *
   * @throws {@link Indices.SearchIndexError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  searchIndex(
    request: Indices.SearchIndexRequest,
    options?: RequestOptions,
  ): ApiPromise<SearchIndexResponse, Indices.SearchIndexError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/indices/search"),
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
        body: { kind: "json", value: request.body, schema: indicesSearchRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: searchIndexResponseInternalSchema },
        errorFactory: Indices.SearchIndexError,
      },
      options,
    );
  }
}

export namespace Indices {
  export type DescribeIndexRequest = {
    /** The index name. */
    indexName: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const describeIndexRequestSchema: Schema<DescribeIndexRequest> = s.lazySchema(() =>
    s.object<DescribeIndexRequest>({
      indexName: s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+")),
      xAmzContentSha256: s.optional(s.string()),
      xAmzDate: s.optional(s.string()),
      xAmzAlgorithm: s.optional(s.string()),
      xAmzCredential: s.optional(s.string()),
      xAmzSecurityToken: s.optional(s.string()),
      xAmzSignature: s.optional(s.string()),
      xAmzSignedHeaders: s.optional(s.string()),
    }),
  );

  export class DescribeIndexError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Declared<"error484", unknown>
      | Declared<"error485", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeIndexError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
      { on: 484, kind: "error484", decode: { kind: "json", schema: s.unknown() } },
      { on: 485, kind: "error485", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type GetBucketsAggregationRequest = {
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
    body: IndicesBucketsRequest;
  };

  export class GetBucketsAggregationError extends ApiError {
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

    static readonly errors: ErrorDecoders<GetBucketsAggregationError> = [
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

  export type GetCardinalityRequest = {
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
    body: IndicesCardinalityRequest;
  };

  export class GetCardinalityError extends ApiError {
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

    static readonly errors: ErrorDecoders<GetCardinalityError> = [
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

  export type GetPercentilesRequest = {
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
    body: IndicesPercentilesRequest;
  };

  export class GetPercentilesError extends ApiError {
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

    static readonly errors: ErrorDecoders<GetPercentilesError> = [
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

  export type GetStatisticsRequest = {
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
    body: IndicesStatisticsRequest;
  };

  export class GetStatisticsError extends ApiError {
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

    static readonly errors: ErrorDecoders<GetStatisticsError> = [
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

  export type ListIndicesRequest = {
    /**
     * The token used to get the next set of results, or <code>null</code> if there are no
     * additional results.
     */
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

  export const listIndicesRequestSchema: Schema<ListIndicesRequest> = s.lazySchema(() =>
    s.object<ListIndicesRequest>({
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int().check(s.gte(1), s.lte(500))),
      xAmzContentSha256: s.optional(s.string()),
      xAmzDate: s.optional(s.string()),
      xAmzAlgorithm: s.optional(s.string()),
      xAmzCredential: s.optional(s.string()),
      xAmzSecurityToken: s.optional(s.string()),
      xAmzSignature: s.optional(s.string()),
      xAmzSignedHeaders: s.optional(s.string()),
    }),
  );

  export class ListIndicesError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Declared<"error484", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListIndicesError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
      { on: 484, kind: "error484", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type SearchIndexRequest = {
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
    body: IndicesSearchRequest;
  };

  export class SearchIndexError extends ApiError {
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

    static readonly errors: ErrorDecoders<SearchIndexError> = [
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
