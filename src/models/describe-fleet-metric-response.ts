import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  aggregationTypeDescribeFleetMetricResponseInternalSchema,
  aggregationTypeDescribeFleetMetricResponseSchema,
  type AggregationTypeDescribeFleetMetricResponse,
} from "./aggregation-type-describe-fleet-metric-response.js";
import {
  fleetMetricUnitDescribeFleetMetricResponseSchema,
  type FleetMetricUnitDescribeFleetMetricResponse,
} from "./fleet-metric-unit-describe-fleet-metric-response.js";

export type DescribeFleetMetricResponse = {
  metricName?: string;
  queryString?: string;
  aggregationType?: AggregationTypeDescribeFleetMetricResponse;
  period?: number;
  aggregationField?: string;
  description?: string;
  queryVersion?: string;
  indexName?: string;
  creationDate?: Date;
  lastModifiedDate?: Date;
  unit?: FleetMetricUnitDescribeFleetMetricResponse;
  version?: number;
  metricArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const describeFleetMetricResponseProperties: s.Shape<DescribeFleetMetricResponse> = {
  metricName: s.optional(s.string()),
  queryString: s.optional(s.string()),
  aggregationType: s.optional(s.lazy(() => aggregationTypeDescribeFleetMetricResponseInternalSchema)),
  period: s.optional(s.int()),
  aggregationField: s.optional(s.string()),
  description: s.optional(s.string()),
  queryVersion: s.optional(s.string()),
  indexName: s.optional(s.string()),
  creationDate: s.optional(s.dateTime()),
  lastModifiedDate: s.optional(s.dateTime()),
  unit: s.optional(s.lazy(() => fleetMetricUnitDescribeFleetMetricResponseSchema)),
  version: s.optional(s.int()),
  metricArn: s.optional(s.string()),
};

export const describeFleetMetricResponseInternalSchema: Schema<DescribeFleetMetricResponse> =
  s.object<DescribeFleetMetricResponse>(describeFleetMetricResponseProperties, {
    additionalProperties: s.json(),
  });

export const describeFleetMetricResponseSchema: Schema<DescribeFleetMetricResponse> = s.lazySchema(() =>
  s.object<DescribeFleetMetricResponse>(
    {
      ...describeFleetMetricResponseProperties,
      metricName: s.optional(
        s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9_\\-\\.]+")),
      ),
      queryString: s.optional(s.string().check(s.minLength(1))),
      aggregationType: s.optional(s.lazy(() => aggregationTypeDescribeFleetMetricResponseSchema)),
      period: s.optional(s.int().check(s.gte(60), s.lte(86400))),
      aggregationField: s.optional(s.string().check(s.minLength(1))),
      description: s.optional(s.string().check(s.maxLength(1024), s.pattern("[\\p{Graph}\\x20]*"))),
      indexName: s.optional(s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+"))),
    },
    { additionalProperties: s.json() },
  ),
);
