import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  dimensionValueOperatorSchema,
  type DimensionValueOperator,
} from "../models/dimension-value-operator.js";
import {
  listMetricValuesResponseInternalSchema,
  type ListMetricValuesResponse,
} from "../models/list-metric-values-response.js";
import type { Servers } from "../servers.js";

export class MetricValues {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Amazon IoT Device Defender List Metric Values
   *
   * @remarks
   * Lists the values reported for an IoT Device Defender metric (device-side metric, cloud-side
   * metric, or custom metric) by the given thing during the specified time period.
   *
   * @returns Success
   *
   * @throws {@link MetricValues.ListMetricValuesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listMetricValues(
    request: MetricValues.ListMetricValuesRequest,
    options?: RequestOptions,
  ): ApiPromise<ListMetricValuesResponse, MetricValues.ListMetricValuesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/metric-values#thingName&metricName&startTime&endTime"),
        auth: this.#auth.hmac,
        pathParams: [],
        query: [
          { name: "thingName", value: request.thingName, schema: s.string() },
          { name: "metricName", value: request.metricName, schema: s.string() },
          { name: "startTime", value: request.startTime, schema: s.dateTime() },
          { name: "endTime", value: request.endTime, schema: s.dateTime() },
          { name: "dimensionName", value: request.dimensionName, schema: s.optional(s.string()) },
          {
            name: "dimensionValueOperator",
            value: request.dimensionValueOperator,
            schema: s.optional(s.lazy(() => dimensionValueOperatorSchema)),
          },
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
        success: { kind: "json", schema: listMetricValuesResponseInternalSchema },
        errorFactory: MetricValues.ListMetricValuesError,
      },
      options,
    );
  }
}

export namespace MetricValues {
  export type ListMetricValuesRequest = {
    /** The name of the thing for which security profile metric values are returned. */
    thingName: string;
    /** The name of the security profile metric for which values are returned. */
    metricName: string;
    /** The start of the time period for which metric values are returned. */
    startTime: Date;
    /** The end of the time period for which metric values are returned. */
    endTime: Date;
    /** The dimension name. */
    dimensionName?: string;
    /** The dimension value operator. */
    dimensionValueOperator?: DimensionValueOperator;
    /** The maximum number of results to return at one time. */
    maxResults?: number;
    /** The token for the next set of results. */
    nextToken?: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const listMetricValuesRequestSchema: Schema<ListMetricValuesRequest> = s.lazySchema(() =>
    s.object<ListMetricValuesRequest>({
      thingName: s.string().check(s.minLength(1), s.maxLength(128)),
      metricName: s.string(),
      startTime: s.dateTime(),
      endTime: s.dateTime(),
      dimensionName: s.optional(
        s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+")),
      ),
      dimensionValueOperator: s.optional(s.lazy(() => dimensionValueOperatorSchema)),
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

  export class ListMetricValuesError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListMetricValuesError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
    ];
  }
}
